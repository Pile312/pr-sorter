import { useRef, useState } from 'react';

export function ReferenceUrl({url, compact = false}: {url: string; compact?: boolean}) {
    const input = useRef<HTMLInputElement>(null);
    const [copied, setCopied] = useState<string | null>(null);

    async function copyUrl() {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(url);
        } catch {
            input.current?.focus();
            input.current?.select();
        }
    }

    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: compact ? '230px' : '420px', margin: 'auto', color: '#fcffef', padding: '8px', boxSizing: 'border-box', height: 'auto', alignItems: 'stretch'}}>
            {!compact && <span>Original AMQ URL (reference only)</span>}
            <input ref={input} value={url} readOnly aria-label="Original AMQ URL" onFocus={(event) => event.currentTarget.select()} style={{boxSizing: 'border-box', width: '100%', minWidth: 0, padding: '8px', borderRadius: '5px', border: '1px solid rgba(255,255,255,.3)', color: '#fcffef', background: 'rgba(0,26,63,.8)', fontSize: '12px'}}/>
            <button type="button" className="basic-button" onClick={() => void copyUrl()} style={{width: '100%', margin: 0, height: 'auto', minHeight: '30px', fontSize: '14px'}}>{copied === url ? 'Copied!' : 'Copy AMQ URL'}</button>
        </div>
    );
}
