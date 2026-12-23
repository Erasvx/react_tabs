export type Tab = {
  id: string;
  title: string;
  content: string;
};

type Props = {
  tabs: Tab[];
  selectedTabId: string;
  onTabSelected: (tab: Tab) => void;
};

export const Tabs = ({ tabs, selectedTabId, onTabSelected }: Props) => {
  let findedTab = tabs.find(tab => {
    return tab.id === selectedTabId;
  });

  if (!findedTab) {
    findedTab = tabs[0];
  }

  return (
    <>
      <ul>
        {tabs.map(tab => {
          return (
            <li
              key={tab.id}
              className={selectedTabId === tab.id ? 'is-active' : ''}
              data-cy="Tab"
            >
              <a
                href={`#${tab.id}`}
                data-cy="TabLink"
                onClick={() => onTabSelected(tab)}
              >
                {tab.title}
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
};
