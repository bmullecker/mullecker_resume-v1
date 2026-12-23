import type { SkillCategory } from '../data';

export default function Skills({ categories }: { categories: SkillCategory[] }) {
    if (!Array.isArray(categories)) return null;
    return (
        <section className="r-section">
            <h2 className="r-heading">Technical Skills</h2>
            <div className="r-body">
                {categories.map((skill, index) => (
                    <div key={index} className="r-skill">
                        <b>{skill.category}</b>
                        <div>
                            {skill.items.map((item, i) => <span key={i} className="r-chip">{item}</span>)}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
