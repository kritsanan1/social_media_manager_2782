import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const ApprovalAnalytics = ({ isVisible, onClose }) => {
  const processingTimeData = [
    { name: 'Mon', avgTime: 2.1, items: 45 },
    { name: 'Tue', avgTime: 1.8, items: 52 },
    { name: 'Wed', avgTime: 2.4, items: 38 },
    { name: 'Thu', avgTime: 1.9, items: 41 },
    { name: 'Fri', avgTime: 2.7, items: 35 },
    { name: 'Sat', avgTime: 3.2, items: 12 },
    { name: 'Sun', avgTime: 2.9, items: 8 }
  ];

  const reviewerPerformanceData = [
    { name: 'Sarah Chen', processed: 28, avgTime: 2.1, accuracy: 96 },
    { name: 'Mike Rodriguez', processed: 35, avgTime: 1.8, accuracy: 94 },
    { name: 'Lisa Thompson', processed: 22, avgTime: 3.2, accuracy: 98 },
    { name: 'David Park', processed: 31, avgTime: 2.4, accuracy: 92 }
  ];

  const approvalStatusData = [
    { name: 'Approved', value: 68, color: '#10B981' },
    { name: 'Rejected', value: 12, color: '#EF4444' },
    { name: 'Revision Requested', value: 15, color: '#F59E0B' },
    { name: 'Pending', value: 5, color: '#6B7280' }
  ];

  const bottleneckData = [
    { stage: 'Legal Review', avgTime: 4.2, items: 23, slaBreaches: 3 },
    { stage: 'Brand Review', avgTime: 1.8, items: 31, slaBreaches: 1 },
    { stage: 'Management Review', avgTime: 6.1, items: 12, slaBreaches: 5 },
    { stage: 'Final Approval', avgTime: 0.8, items: 18, slaBreaches: 0 }
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg shadow-lg max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Approval Analytics</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Performance insights and bottleneck analysis
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-micro"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Processing Time</p>
                  <p className="text-2xl font-semibold text-foreground">2.4h</p>
                </div>
                <Icon name="Clock" size={24} className="text-primary" />
              </div>
              <div className="flex items-center mt-2">
                <Icon name="TrendingDown" size={14} className="text-success mr-1" />
                <span className="text-xs text-success">12% faster</span>
              </div>
            </div>

            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">SLA Compliance</p>
                  <p className="text-2xl font-semibold text-foreground">85%</p>
                </div>
                <Icon name="Target" size={24} className="text-success" />
              </div>
              <div className="flex items-center mt-2">
                <Icon name="TrendingUp" size={14} className="text-success mr-1" />
                <span className="text-xs text-success">5% improvement</span>
              </div>
            </div>

            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approval Rate</p>
                  <p className="text-2xl font-semibold text-foreground">68%</p>
                </div>
                <Icon name="CheckCircle" size={24} className="text-primary" />
              </div>
              <div className="flex items-center mt-2">
                <Icon name="Minus" size={14} className="text-muted-foreground mr-1" />
                <span className="text-xs text-muted-foreground">No change</span>
              </div>
            </div>

            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Reviewers</p>
                  <p className="text-2xl font-semibold text-foreground">12</p>
                </div>
                <Icon name="Users" size={24} className="text-accent" />
              </div>
              <div className="flex items-center mt-2">
                <Icon name="TrendingUp" size={14} className="text-success mr-1" />
                <span className="text-xs text-success">2 new this week</span>
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Processing Time Trend */}
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Processing Time Trend
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={processingTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" stroke="#64748B" />
                    <YAxis stroke="#64748B" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#FFFFFF', 
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="avgTime" 
                      stroke="#2563EB" 
                      strokeWidth={2}
                      dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Approval Status Distribution */}
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Approval Status Distribution
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={approvalStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {approvalStatusData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-4 mt-4">
                {approvalStatusData?.map((item) => (
                  <div key={item?.name} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item?.color }}
                    ></div>
                    <span className="text-sm text-foreground">{item?.name}</span>
                    <span className="text-sm text-muted-foreground">({item?.value}%)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviewer Performance */}
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Reviewer Performance
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reviewerPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" stroke="#64748B" />
                    <YAxis stroke="#64748B" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#FFFFFF', 
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="processed" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bottleneck Analysis */}
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Bottleneck Analysis
              </h3>
              <div className="space-y-3">
                {bottleneckData?.map((stage, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">{stage?.stage}</div>
                      <div className="text-sm text-muted-foreground">
                        {stage?.items} items • {stage?.avgTime}h avg
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${
                        stage?.slaBreaches > 0 ? 'text-error' : 'text-success'
                      }`}>
                        {stage?.slaBreaches} SLA breaches
                      </div>
                      <div className="w-16 bg-muted rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full ${
                            stage?.slaBreaches > 2 ? 'bg-error' : 
                            stage?.slaBreaches > 0 ? 'bg-warning' : 'bg-success'
                          }`}
                          style={{ width: `${Math.min(100, (stage?.avgTime / 8) * 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-8 bg-background rounded-lg p-4 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground">Management Review Bottleneck</h4>
                  <p className="text-sm text-muted-foreground">
                    Average processing time is 6.1h with 5 SLA breaches. Consider adding more reviewers or adjusting SLA targets.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Icon name="TrendingUp" size={20} className="text-success mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground">Improved Brand Review</h4>
                  <p className="text-sm text-muted-foreground">
                    Brand review stage shows excellent performance with 1.8h average time and minimal SLA breaches.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalAnalytics;