export default function Manifesto() {
  return (
    <section className="bg-blue-900 py-20 text-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute right-0 top-0 transform translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        {/* LEFT: The Story */}
        <div className="md:w-1/2 space-y-6">
          <div className="inline-block bg-blue-800 text-blue-200 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-sm border border-blue-700">
            Our Promise
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
            Built by Immigrants, <br />
            <span className="text-blue-300">For Immigrants.</span>
          </h2>
          <div className="text-blue-100 text-lg leading-relaxed space-y-4 font-light">
            <p>
              I remember the fear of opening a letter from USCIS. I remember the stress of checking my bank account,
              wondering if I could afford a lawyer to help me fill out a "simple" form.
            </p>
            <p>
              The system is designed to be confusing. One typo can lead to a rejection. We believe that{' '}
              <strong>safety should not be a luxury</strong>.
            </p>
          </div>

          <div className="pt-6 flex items-center gap-4">
            {/* Optional: Put your own avatar here later */}
            <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center font-bold text-xl font-serif">
              A
            </div>
            <div>
              <p className="font-bold text-white">Abylay</p>
              <p className="text-sm text-blue-300">Founder & Engineer</p>
            </div>
          </div>
        </div>

        {/* RIGHT: The Visual Proof */}
        <div className="md:w-1/2">
          <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl shadow-2xl">
            {/* Abstract visual of "Code protecting a Family" */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="font-mono text-sm text-blue-200 space-y-2">
                <p>
                  <span className="text-purple-400">const</span> <span className="text-yellow-300">mission</span> ={' '}
                  <span className="text-green-300">"Protect Families"</span>;
                </p>
                <p>
                  <span className="text-purple-400">if</span> (user.isConfused) {'{'}
                </p>
                <p className="pl-4 text-gray-400">// We guide them safely</p>
                <p className="pl-4">
                  SafeApply.<span className="text-blue-300">simplify</span>(forms);
                </p>
                <p>{'}'}</p>
                <p>
                  <span className="text-purple-400">return</span> <span className="text-green-300">Security</span>;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
