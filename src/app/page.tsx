import { supabase } from "@/lib/supabase";
import PortfolioUI from "@/components/PortfolioUI";
// Fallback local data if Supabase fetch fails (e.g. if tables don't exist yet)
import { skills as fallbackSkills, projects as fallbackProjects, publications as fallbackPubs } from "@/lib/data";

export default async function Home() {
  // Fetch Skills
  const { data: skillsData, error: skillsError } = await supabase
    .from("skills")
    .select("*");

  // Fetch Projects
  const { data: projectsData, error: projectsError } = await supabase
    .from("projects")
    .select("*")
    .order("order_index", { ascending: true });

  // Fetch Research
  const { data: researchData, error: researchError } = await supabase
    .from("research_publications")
    .select("*");

  // If there's an error (e.g., tables not created yet), use fallback data
  const skills = skillsData && skillsData.length > 0 ? skillsData : fallbackSkills;
  
  // Need to map the local DB schema to the Supabase schema in case of fallback,
  // and ensure stale Supabase placeholder '#' links or old project titles are normalized.
  const projects = projectsData && projectsData.length > 0 
    ? projectsData.map((p, idx) => {
        const fallback = fallbackProjects[p.order_index ? p.order_index - 1 : idx];
        const isOldCropTitle = p.title === "AI-Based Crop Suitability (Ongoing)";
        return {
          ...p,
          title: isOldCropTitle && fallback ? fallback.title : p.title,
          live_url: p.live_url && p.live_url !== "#" ? p.live_url : (fallback?.liveUrl || ""),
          github_url: p.github_url && p.github_url !== "#" ? p.github_url : (fallback?.githubUrl || ""),
        };
      })
    : fallbackProjects.map(p => ({
        ...p,
        image_url: p.image,
        tech_stack: p.techStack,
        live_url: p.liveUrl,
        github_url: p.githubUrl,
        is_featured: p.isFeatured
      }));

  const publications = researchData && researchData.length > 0
    ? researchData.map((pub, idx) => {
        const fallback = fallbackPubs[idx];
        const isOldCropPub = pub.title === "AI-Based Crop Suitability Prediction Using GIS and Remote Sensing";
        return {
          ...pub,
          title: isOldCropPub && fallback ? fallback.title : pub.title,
          url: pub.url && pub.url !== "#" ? pub.url : (fallback?.url || ""),
        };
      })
    : fallbackPubs;

  return (
    <PortfolioUI 
      skills={skills}
      projects={projects}
      publications={publications}
    />
  );
}
