export interface PhoneProps {
  children: React.ReactNode;
}

export function Phone({ children }: PhoneProps) {
  return (
    <div className="flex justify-center">
      <div className="phone">
        <div className="notch" />
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="status-bar">
      <span>7:21</span>
      <span className="flex gap-1.25 items-center text-xs">
        <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor">
          <rect x="0" y="7" width="2.5" height="3" rx="0.5" />
          <rect x="3.5" y="5" width="2.5" height="5" rx="0.5" />
          <rect x="7" y="3" width="2.5" height="7" rx="0.5" />
          <rect x="10.5" y="0" width="2.5" height="10" rx="0.5" />
        </svg>
        <svg width="20" height="10" viewBox="0 0 20 10" fill="none" stroke="currentColor" strokeWidth="0.5">
          <rect x="0.5" y="0.5" width="17" height="9" rx="2" />
          <rect x="2" y="2" width="14" height="6" rx="1" fill="currentColor" />
          <rect x="18.5" y="3.5" width="1.5" height="3" rx="0.5" />
        </svg>
      </span>
    </div>
  );
}
