const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../models/User');

const createCheckoutSession = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    let customerId = user.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: {
          userId: user._id.toString()
        }
      });
      customerId = customer.id;
      user.stripeCustomerId = customerId;
      await user.save();
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'TaskFlow Pro Monthly Subscription',
              description: 'Access all premium features'
            },
            unit_amount: 1999,
            recurring: {
              interval: 'month'
            }
          },
          quantity: 1
        }
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/billing?success=true`,
      cancel_url: `${process.env.FRONTEND_URL}/billing?canceled=true`,
      metadata: {
        userId: user._id.toString()
      }
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        const userId = session.metadata.userId;
        await User.findByIdAndUpdate(userId, {
          subscriptionStatus: 'active',
          stripeSubscriptionId: session.subscription
        });
        break;

      case 'customer.subscription.deleted':
        const subscription = event.data.object;
        const user = await User.findOne({ stripeCustomerId: subscription.customer });
        if (user) {
          user.subscriptionStatus = 'inactive';
          user.stripeSubscriptionId = null;
          await user.save();
        }
        break;

      case 'customer.subscription.updated':
        const updatedSubscription = event.data.object;
        const userToUpdate = await User.findOne({ 
          stripeCustomerId: updatedSubscription.customer 
        });
        if (userToUpdate) {
          userToUpdate.subscriptionStatus = updatedSubscription.status === 'active' ? 'active' : 'inactive';
          await userToUpdate.save();
        }
        break;
    }

    res.json({ received: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCheckoutSession,
  handleWebhook
};
