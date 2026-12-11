/** The catalog, palettes and tool hosts all address the same drawn mark by its route. */
export function ToolMark({
  id,
  size = 'md',
}: {
  id: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}) {
  const [category, slug] = id.replace(/^\/|\/$/g, '').split('/');
  return (
    <svg aria-hidden="true" className={`tool-mark tool-mark-${size}`} viewBox="0 0 48 48">
      <use href={`/tool-marks/${category}.svg#${slug}`} />
    </svg>
  );
}
