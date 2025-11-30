import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import api from '@/lib/axios';
import { CheckSquare, Clock, ListTodo } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    total: 0,
    todo: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/tasks');
        const tasks = response.data;
        setStats({
          total: tasks.length,
          todo: tasks.filter((t: any) => t.status === 'todo').length,
          inProgress: tasks.filter((t: any) => t.status === 'in-progress').length,
          completed: tasks.filter((t: any) => t.status === 'completed').length,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's an overview of your tasks</p>
        </div>

        <div className="mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold mb-1">Account Status</h2>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
              <Badge className={user?.subscriptionStatus === 'active' ? 'bg-green-500' : 'bg-gray-500'}>
                {user?.subscriptionStatus === 'active' ? 'Premium' : 'Free'}
              </Badge>
            </div>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 hover:shadow-soft transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                <ListTodo className="h-6 w-6 text-white" />
              </div>
              <span className="text-3xl font-bold">{stats.total}</span>
            </div>
            <h3 className="font-semibold">Total Tasks</h3>
            <p className="text-sm text-muted-foreground">All your tasks</p>
          </Card>

          <Card className="p-6 hover:shadow-soft transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-gray-500/20 flex items-center justify-center">
                <Clock className="h-6 w-6 text-gray-600" />
              </div>
              <span className="text-3xl font-bold">{stats.todo}</span>
            </div>
            <h3 className="font-semibold">To Do</h3>
            <p className="text-sm text-muted-foreground">Pending tasks</p>
          </Card>

          <Card className="p-6 hover:shadow-soft transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-3xl font-bold">{stats.inProgress}</span>
            </div>
            <h3 className="font-semibold">In Progress</h3>
            <p className="text-sm text-muted-foreground">Active tasks</p>
          </Card>

          <Card className="p-6 hover:shadow-soft transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckSquare className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-3xl font-bold">{stats.completed}</span>
            </div>
            <h3 className="font-semibold">Completed</h3>
            <p className="text-sm text-muted-foreground">Finished tasks</p>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
