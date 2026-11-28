import { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePwa } from '../../lib/pwa';

/**
 * "Install app" in the staff header. Chrome, Edge, Android and Windows/Android POS
 * terminals get the browser's install prompt; iPhone and iPad get the two Safari
 * steps, since iOS has no prompt. Hidden once Melio is installed.
 */
export default function InstallAppButton() {
  const { canInstall, install, needsIosSteps } = usePwa();
  const [showSteps, setShowSteps] = useState(false);
  if (!canInstall && !needsIosSteps) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => (canInstall ? install() : setShowSteps((v) => !v))}
        className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:text-orange-700 dark:text-gray-200 dark:hover:text-white"
        title="Install Melio on this device so it opens like an app, even without internet"
        aria-expanded={needsIosSteps ? showSteps : undefined}
      >
        <Download className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
        <span className="hidden sm:inline">Install app</span>
      </button>
      {showSteps && (
        <div role="dialog" aria-label="Install Melio on this iPhone or iPad" className="glass-raised absolute right-0 z-50 mt-2 w-72 rounded-2xl p-4 text-sm text-gray-700 dark:text-gray-200">
          <div className="mb-2 flex items-start justify-between gap-2">
            <p className="font-bold text-gray-900 dark:text-gray-100">Install Melio</p>
            <button type="button" onClick={() => setShowSteps(false)} className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-white" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
          </div>
          <ol className="space-y-2">
            <li className="flex items-center gap-2">1. Tap <Share className="h-4 w-4 text-orange-500" aria-label="Share" /> in Safari's toolbar.</li>
            <li className="flex items-center gap-2">2. Choose <PlusSquare className="h-4 w-4 text-orange-500" aria-hidden="true" /> <strong>Add to Home Screen</strong>.</li>
          </ol>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Use Safari: other iPhone browsers may not offer this.</p>
        </div>
      )}
    </div>
  );
}
