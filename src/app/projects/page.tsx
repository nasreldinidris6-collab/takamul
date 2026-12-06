import { TopBar } from "@/components/TopBar";
import { ProjectTable } from "@/components/ProjectTable";

export default function ProjectsPage() {
  return (
    <>
      <TopBar
        titleAr="محفظة المشاريع التنموية"
        subtitleAr="إدارة شاملة لمشاريع المحافظة — بحث، تصفية، وعرض متعدد"
      />
      <div className="p-6">
        <div className="card p-5">
          <ProjectTable />
        </div>
      </div>
    </>
  );
}
