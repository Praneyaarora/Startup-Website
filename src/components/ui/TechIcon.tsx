import {
  siPython, siPandas, siNumpy, siPlotly, siScikitlearn, siTensorflow, siPytorch, siKeras, siOpencv,
  siHuggingface, siReact, siNextdotjs, siJavascript, siTypescript, siNodedotjs, siTailwindcss, siHtml5,
  siCss, siFastapi, siExpress, siPostgresql, siMongodb, siSupabase, siRedis, siDocker, siGit, siGithub,
  siGooglecloud, siN8n, siUltralytics, siJupyter, siMlflow, siLangchain, siLooker,
} from 'simple-icons';

// Named imports keep the bundle to just the marks we use (tree-shaken).
const registry: Record<string, { path: string }> = {
  siPython, siPandas, siNumpy, siPlotly, siScikitlearn, siTensorflow, siPytorch, siKeras, siOpencv,
  siHuggingface, siReact, siNextdotjs, siJavascript, siTypescript, siNodedotjs, siTailwindcss, siHtml5,
  siCss, siFastapi, siExpress, siPostgresql, siMongodb, siSupabase, siRedis, siDocker, siGit, siGithub,
  siGooglecloud, siN8n, siUltralytics, siJupyter, siMlflow, siLangchain, siLooker,
};

/**
 * Renders an official brand mark from simple-icons (CC0) in a single brand-palette tone.
 * Brands that don't distribute their mark there get a neutral text monogram — never a
 * hand-drawn imitation.
 */
export function TechIcon({ icon, name, size = 22 }: { icon: string | null; name: string; size?: number }) {
  const si = icon ? registry[icon] : undefined;
  if (si) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={`${name} logo`} className="tech-icon">
        <path d={si.path} fill="currentColor" />
      </svg>
    );
  }
  const words = name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean);
  const mono = (words.length > 1 ? words.map((w) => w[0]).join('') : name.slice(0, 2)).slice(0, 3).toUpperCase();
  return (
    <span className="tech-icon tech-icon--mono" style={{ width: size + 4, height: size + 4 }} aria-hidden="true">
      {name.length <= 3 ? name.toUpperCase() : mono}
    </span>
  );
}
