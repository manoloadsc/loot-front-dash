import { cn } from '@/lib/utils';
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm';

export default function TextMessage({ message }: { message: { message: string; role: string; }; }) {
  return (
    <p className={cn("flex flex-col bg-[#151515] px-4 py-2 rounded-2xl max-w-[calc(100%-56px)]", {
      "rounded-tl-none": message.role === "assistant", 
      "rounded-tr-none": message.role === "user",
    })}>
    <Markdown  
    remarkPlugins={[remarkGfm]}
    components={{
        h1: ({node, ...props}) => (
          <h1 className="text-4xl font-bold my-4" {...props} />
        ),
        p: ({node, ...props}) => (
          <p className="text-base leading-relaxed my-2 text-[#f0f0f0f0]" {...props} />
        ),
        ul: ({node, ...props}) => (
          <ul className="list-disc list-outside my-2" {...props} />
        ),
        li: ({node, ...props}) => (
          <li className="ml-4 my-1" {...props} />
        ),
        strong: ({node, ...props}) => (
          <strong className="font-bold text-white" {...props} />
        ),
        ol: ({node, ...props}) => (
          <ol className="list-decimal list-outside my-2" {...props} />
        ),
        hr: ({node, ...props}) => (
          <hr className="my-4" {...props} />
        ),
        img: ({node, ...props}) => (
          <img className="my-4 w-40 h-40" {...props} />
        ),
        table: ({node, ...props}) => (
          <table className="my-4 border border-white/30 w-full text-sm text-left border-collapse" {...props} />
        ),
        thead: ({node, ...props}) => (
          <thead className="bg-white/10 text-white font-semibold" {...props} />
        ),
        tbody: ({node, ...props}) => <tbody {...props} />,
        tr: ({node, ...props}) => (
          <tr className="border-b border-white/10" {...props} />
        ),
        th: ({node, ...props}) => (
          <th className="px-3 py-2 text-white font-medium border border-white/20" {...props} />
        ),
        td: ({node, ...props}) => (
          <td className="px-3 py-2 border border-white/10 text-white/80" {...props} />
        ),
      }}
    >{message.message}</Markdown>
    </p>
  )
}
