import type { PersonalInfo } from '../data';

export default function Header({ personalInfo }: { personalInfo: PersonalInfo }) {
    const items = [personalInfo.location, personalInfo.phone, personalInfo.email, personalInfo.linkedin];
    return (
        <header>
            <h1 className="r-name">{personalInfo.name}</h1>
            <p className="r-role">{personalInfo.title}</p>
            <div className="r-contact">
                {items.filter(Boolean).map((item) => <span key={item}>{item}</span>)}
            </div>
        </header>
    );
}
