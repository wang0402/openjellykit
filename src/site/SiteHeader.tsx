import { categories } from '@/content/categories';
import { toolCount } from './registry';
import { OpenFileButton } from './FileEntry';
import { Moon, RotateCw, Sun, WifiOff } from './icons';
import { Link } from './Link';
import { OfflineStatus } from './OfflineStatus';
import { ThemeToggle } from './ThemeControls';
import { WorkspaceNav } from './WorkspaceNav';
import { s } from '@/strings/site/header';
import { s as offline } from '@/strings/site/offline-status';

export function SiteHeader() {
  return (
    <>
      <WorkspaceNav
        counts={categories.map((c) => toolCount(c.id))}
        actions={
          <>
            <OpenFileButton />
            <ThemeToggle
              sun={<Sun />}
              moon={<Moon />}
              label={s.switchBetweenLightAndDark}
              title={s.switchTheme}
            />
          </>
        }
      />
      <div className="studio-offline">
        <OfflineStatus
          staleText={<span>{offline.aNewerVersionOf}</span>}
          reloadLabel={
            <>
              <RotateCw aria-hidden="true" />
              <span>{offline.reloadToUpdate}</span>
            </>
          }
          offlineNotice={
            <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 border-t border-line bg-warn-soft px-4 py-1.5 text-[13px] text-ink">
              <span className="flex shrink-0 [&>svg]:size-3.5">
                <WifiOff aria-hidden="true" />
              </span>
              <span>{offline.youAreOfflinePages}</span>
              <Link
                href="/offline/"
                className="font-medium text-accent-text underline underline-offset-2"
              >
                {offline.seeWhatIsSaved}
              </Link>
            </p>
          }
        />
      </div>
    </>
  );
}
