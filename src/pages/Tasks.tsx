import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { CheckSquare, Calendar, User, Filter } from 'lucide-react';
import { taskService } from '@/services/taskService';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatDate, isOverdue, isDueSoon } from '@/utils/date';

export const Tasks: React.FC = () => {
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['all-tasks'],
    queryFn: () => taskService.getTasks(),
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'danger';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'success';
      case 'in_progress':
        return 'info';
      case 'in_review':
        return 'warning';
      default:
        return 'default';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Tasks</h1>
          <p className="text-gray-600 mt-2">View and manage all your tasks</p>
        </div>
      </div>

      {tasks.length > 0 ? (
        <div className="space-y-3">
          {tasks.map((task) => (
            <Card key={task.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-start space-x-4">
                    <Link
                      to={`/tasks/${task.id}`}
                      className="text-lg font-medium text-gray-900 hover:text-primary-600"
                    >
                      {task.title}
                    </Link>
                  </div>

                  <p className="text-sm text-gray-600">{task.description}</p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant={getStatusColor(task.status)}>
                      {task.status.replace('_', ' ')}
                    </Badge>

                    <Badge variant={getPriorityColor(task.priority)}>
                      {task.priority}
                    </Badge>

                    {task.project && (
                      <Link
                        to={`/projects/${task.project.id}/board`}
                        className="text-xs text-primary-600 hover:text-primary-700"
                      >
                        {task.project.name}
                      </Link>
                    )}

                    {task.dueDate && (
                      <div
                        className={`flex items-center text-xs ${
                          isOverdue(task.dueDate)
                            ? 'text-red-600'
                            : isDueSoon(task.dueDate)
                            ? 'text-yellow-600'
                            : 'text-gray-500'
                        }`}
                      >
                        <Calendar className="h-3 w-3 mr-1" />
                        {formatDate(task.dueDate)}
                      </div>
                    )}

                    {task.assignee && (
                      <div className="flex items-center text-xs text-gray-500">
                        <User className="h-3 w-3 mr-1" />
                        {task.assignee.name}
                      </div>
                    )}
                  </div>

                  {task.tags && task.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {task.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CheckSquare}
          title="No tasks yet"
          description="Tasks will appear here once they are created in projects."
        />
      )}
    </div>
  );
};
