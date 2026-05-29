import React from 'react';

const WhyWrongPanel = ({ wrongReasons }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6">

      <div className="mb-5">
        <h3 className="text-2xl font-black text-slate-900">
          Why Other Answers Are Wrong
        </h3>

        <p className="text-slate-500 mt-1">
          This section prevents common certification exam confusion.
        </p>
      </div>

      <div className="space-y-4">
        {wrongReasons.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-rose-100 bg-rose-50 p-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-black">
                ✗
              </div>

              <div>
                <p className="font-black text-slate-900 mb-1">
                  {item.option}
                </p>

                <p className="text-slate-700 leading-relaxed">
                  {item.reason}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyWrongPanel;