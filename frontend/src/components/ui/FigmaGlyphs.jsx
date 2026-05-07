export function ProfileGlyph({ className = "" }) {
  return (
    <span className={`relative block ${className}`}>
      <span className="absolute left-1/2 top-0 h-[38%] w-[38%] -translate-x-1/2 rounded-full border border-current padding-right-30" />
      <span className="absolute bottom-0 left-1/2 h-[42%] w-[70%] -translate-x-1/2 rounded-t-full border border-current border-b-0" />
    </span>
  );
}

export function SearchGlyph({ className = "" }) {
  return (
    <span className={`relative block ${className}`}>
      <span className="absolute left-[8%] top-[8%] h-[58%] w-[58%] rounded-full border-[1.5px] border-current" />
      <span className="absolute bottom-[10%] right-[8%] h-[1.5px] w-[34%] rotate-45 bg-current" />
    </span>
  );
}

export function CloseGlyph({ className = "" }) {
  return (
    <span className={`relative block ${className}`}>
      <span className="absolute left-1/2 top-1/2 h-[1.5px] w-full -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
      <span className="absolute left-1/2 top-1/2 h-[1.5px] w-full -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
    </span>
  );
}

export function CameraGlyph({ className = "" }) {
  return (
    <span className={`relative block ${className}`}>
      <span className="absolute inset-x-[10%] top-[24%] bottom-[12%] rounded-[4px] border border-current" />
      <span className="absolute left-[28%] top-[10%] h-[18%] w-[18%] rounded-[3px] border border-current bg-white" />
      <span className="absolute left-1/2 top-[45%] h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-current" />
    </span>
  );
}

export function EditGlyph({ className = "" }) {
  return (
    <span className={`relative block ${className}`}>
      <span className="absolute left-[15%] top-[62%] h-[1.5px] w-[55%] bg-current" />
      <span className="absolute left-[28%] top-[20%] h-[1.5px] w-[52%] rotate-[-45deg] bg-current" />
      <span className="absolute right-[12%] top-[18%] h-[18%] w-[18%] rotate-45 border border-current bg-white" />
    </span>
  );
}

export function SuccessGlyph({ className = "" }) {
  return (
    <span className={`relative block ${className}`}>
      <span className="absolute inset-0 rounded-full bg-[#dff1ff]" />
      <span className="absolute left-[26%] top-[50%] h-[8%] w-[20%] rotate-45 bg-[#0057b8]" />
      <span className="absolute left-[40%] top-[44%] h-[8%] w-[34%] -rotate-45 bg-[#0057b8]" />
    </span>
  );
}
