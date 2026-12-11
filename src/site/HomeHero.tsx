import { HomeSearch } from './HomeSearch';
import { FILE_ANSWER_ID, SEARCH_ANSWER_ID } from './file-entry-ids';
import { HOME_SEARCH_ICON_CLASS, HOME_SEARCH_LOOK, homeSearchWords } from './home-search-words';
import { ClipboardPaste, FolderOpen, Search, X } from './icons';
import { WorkspaceCover } from './WorkspaceCover';
import { workspace as w } from '@/strings/site/workspace';

export function HomeHero({ toolCount }: { toolCount: number }) {
  return (
    <div data-hero="">
      <WorkspaceCover>
        <div data-hero-card="" className="home-launch">
          <HomeSearch
            look={HOME_SEARCH_LOOK}
            words={{ ...homeSearchWords(toolCount), placeholder: w.searchHint, clear: w.clear }}
            icon={
              <span className={HOME_SEARCH_ICON_CLASS}>
                <Search />
              </span>
            }
            clearIcon={<X />}
          />
          <div className="home-file-buttons" data-drop-well="">
            <button type="button" data-file-open="">
              <FolderOpen />
              {w.choose}
            </button>
            <button type="button" data-file-paste="">
              <ClipboardPaste />
              {w.paste}
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="home-drop-feedback">
          <strong data-drop-kind="">{w.drag}</strong>
          <span data-drop-hint="">{w.dragHint}</span>
        </div>
      </WorkspaceCover>
      <div id={SEARCH_ANSWER_ID} />
      <div id={FILE_ANSWER_ID} />
    </div>
  );
}
