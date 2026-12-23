import type { PersonalInfo } from '../data';

const clean = (url: string) => url.trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');

export default function Header({ personalInfo }: { personalInfo: PersonalInfo }) {
    const { location, phone, email, linkedin, portfolio } = personalInfo;
    const links = [linkedin, portfolio].filter((url): url is string => Boolean(url?.trim())).map(clean);
    return (
        <header>
            <h1 className="r-name">{personalInfo.name}</h1>
            <p className="r-role">{personalInfo.title}</p>
            <div className="r-contact">
                {location && <span>{location}</span>}
                {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>}
                {email && <a href={`mailto:${email}`}>{email}</a>}
                {links.map((url) => <a key={url} href={`https://${url}`} target="_blank" rel="noreferrer">{url}</a>)}
            </div>
        </header>
    );
}
