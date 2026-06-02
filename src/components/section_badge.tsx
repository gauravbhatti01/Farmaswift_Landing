type SectionBadgeProps = {
  title: string;
  id?: string;
};

export default function SectionBadge({ title, id }: SectionBadgeProps) {
  return (
    <div id={id} className="sectionBadge">
      <div></div>
      {title}
    </div>
  );
}
