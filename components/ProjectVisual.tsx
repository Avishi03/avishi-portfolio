import { ReactNode } from "react";

function Box({ children }: { children: ReactNode }) {
  return <span className="bg-bg-3 border border-border px-2 py-1 rounded text-text font-mono text-[9px]">{children}</span>;
}
function Arrow() { return <span className="text-accent">→</span>; }
function Metric({ children }: { children: ReactNode }) {
  return <span className="inline-block bg-accent/10 text-accent px-1.5 py-0.5 rounded text-[10px] m-0.5">{children}</span>;
}

export default function ProjectVisual({ type, icon, label }: { type: "drishti" | "video" | "medichain" | "bert" | "url"; icon: string; label: string; }) {
  return (
    <div className="relative bg-bg-2 border border-border rounded-2xl aspect-[16/10] p-6 font-mono text-[11px] overflow-hidden hover:border-accent transition-all w-full h-full">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgb(var(--accent)/0.08),transparent_60%)]" />
      <div className="relative">
        <div className="flex gap-2 items-center text-text-mute text-[10px] mb-4">
          <span className="bg-bg-3 px-2 py-0.5 rounded text-accent">{icon} {label}</span>
        </div>
        {type === "drishti" && <DrishtiViz />}
        {type === "video" && <VideoViz />}
        {type === "medichain" && <MedichainViz />}
        {type === "bert" && <BertViz />}
        {type === "url" && <UrlViz />}
      </div>
    </div>
  );
}

function DrishtiViz() {
  return (
    <>
      <div className="flex flex-wrap gap-1 items-center mb-3">
        <Box>Signal</Box><Arrow /><Box>Technical</Box><Arrow /><Box>Fundamental</Box><Arrow /><Box>Portfolio</Box>
      </div>
      <div className="text-text-mute mb-1">{`// model routing`}</div>
      <div className="text-text-dim"><span className="text-accent-2">if</span> intent: groq.<span className="text-accent-3">llama-3.1-8b</span></div>
      <div className="text-text-dim"><span className="text-accent-2">if</span> sentiment: groq.<span className="text-accent-3">llama-3.3-70b</span></div>
      <div className="text-text-dim"><span className="text-accent-2">if</span> reasoning: claude.<span className="text-accent-3">sonnet</span></div>
      <div className="mt-3 text-text-mute">{`// cost reduction`}</div>
      <div className="flex flex-wrap"><Metric>-85% inference cost</Metric><Metric>12 live signals</Metric><Metric>100+ NSE tickers</Metric></div>
    </>
  );
}

function VideoViz() {
  return (
    <>
      <div className="flex flex-wrap gap-1 items-center mb-1">
        <Box>Upload</Box><Arrow /><Box>S3</Box><Arrow /><Box>SQS</Box><Arrow /><Box>Worker</Box>
      </div>
      <div className="ml-24 my-1"><Arrow /></div>
      <div className="ml-12 flex gap-1 items-center mb-3">
        <Box>FFmpeg ABR</Box><Arrow /><Box>CloudFront</Box>
      </div>
      <div className="text-text-mute mb-1">{`// p99 latency`}</div>
      <div className="text-text-dim">before: <span className="text-warn">240ms</span></div>
      <div className="text-text-dim">after:&nbsp;&nbsp;<span className="text-accent-3">18ms</span> <Metric>-92%</Metric></div>
      <div className="mt-2 text-text-mute">{`// dedup via SHA-256`}</div>
    </>
  );
}

function MedichainViz() {
  return (
    <>
      <div className="text-text-mute mb-1">{`// MediChain.sol`}</div>
      <div className="text-text-dim"><span className="text-accent-2">contract</span> <span className="text-accent-3">MediChain</span> {"{"}</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">function</span> <span className="text-accent-3">registerBatch</span>()</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">function</span> <span className="text-accent-3">transferOwnership</span>()</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">function</span> <span className="text-accent-3">verifyAuthenticity</span>()</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">function</span> <span className="text-accent-3">recallBatch</span>()</div>
      <div className="text-text-dim">{"}"}</div>
      <div className="mt-2 text-text-mute">{`// test coverage`}</div>
      <div><Metric>30+ tests passing</Metric><Metric>full V&V lifecycle</Metric></div>
    </>
  );
}

function BertViz() {
  return (
    <>
      <div className="text-text-mute mb-1">{`# model.py`}</div>
      <div className="text-text-dim"><span className="text-accent-2">class</span> <span className="text-accent-3">MultiHeadAttention</span>(nn.<span className="text-accent-3">Module</span>):</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">def</span> <span className="text-accent-3">forward</span>(<span className="text-warn">self</span>, x):</div>
      <div className="text-text-dim">&nbsp;&nbsp;&nbsp;&nbsp;Q = <span className="text-warn">self</span>.W_q(x)</div>
      <div className="text-text-dim">&nbsp;&nbsp;&nbsp;&nbsp;K = <span className="text-warn">self</span>.W_k(x)</div>
      <div className="text-text-dim">&nbsp;&nbsp;&nbsp;&nbsp;V = <span className="text-warn">self</span>.W_v(x)</div>
      <div className="text-text-dim">&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent-2">return</span> softmax(Q@K.T/√d)@V</div>
      <div className="mt-2 text-text-mute">{`# trained both`}</div>
      <div><Metric>BERT (MLM)</Metric><Metric>GPT (CLM)</Metric><Metric>WandB sweeps</Metric></div>
    </>
  );
}

function UrlViz() {
  return (
    <>
      <div className="text-text-mute mb-1">{`// token bucket (from scratch)`}</div>
      <div className="text-text-dim"><span className="text-accent-2">def</span> <span className="text-accent-3">allow_request</span>(ip):</div>
      <div className="text-text-dim">&nbsp;&nbsp;tokens = redis.get(ip)</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">if</span> tokens &gt; <span className="text-warn">0</span>: <span className="text-accent-2">return</span> True</div>
      <div className="text-text-dim">&nbsp;&nbsp;<span className="text-accent-2">return</span> False&nbsp;&nbsp;<span className="text-text-mute">{`# 429`}</span></div>
      <div className="mt-2 text-text-mute">{`// kafka click stream`}</div>
      <div className="text-text-dim">click → kafka → analytics_db</div>
      <div className="mt-2"><Metric>100 req/min/IP</Metric><Metric>sub-ms latency</Metric><Metric>Bloom O(1)</Metric></div>
    </>
  );
}
