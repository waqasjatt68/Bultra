import { ArrowRight } from 'lucide-react';

export function TasksSection() {
  const tasks = [
    {
      title: 'Tasks must enable the OPV. Local transfer method.',
      description: 'To start OPV via the Local transfer method, please provide additional materials.',
      actionText: 'Preview',
      actionIcon: true,
    },
    {
      title: 'Verify your email',
      description: 'Check your inbox to verify your email address.',
      actionText: 'Preview',
      actionIcon: true,
    },
  ];

  return (
    <div className="mt-8 sm:mt-10 bg-white rounded-[16px] sm:rounded-[20px] p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[14px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
          Tasks
        </h2>
        <button className="text-[10px] font-medium text-[#014BBC] hover:underline" style={{ fontFamily: 'Inter' }}>
          View all →
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task, index) => (
          <div key={index} className="p-4 rounded-xl border border-[#E9EAEB] hover:border-[#0D6EFF] transition-all group">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 bg-[#0D6EFF] rounded-full"></div>
                  <h3 className="text-[12px] font-semibold text-[#181D27]" style={{ fontFamily: 'Inter' }}>
                    {task.title}
                  </h3>
                </div>
                <p className="text-[12px] text-[#535862] font-normal" style={{ fontFamily: 'Inter' }}>
                  {task.description}
                </p>
              </div>
              <button className="flex items-center gap-1 text-[12px] font-semibold text-[#014BBC] hover:gap-2 transition-all">
                <span style={{ fontFamily: 'Inter' }}>{task.actionText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
