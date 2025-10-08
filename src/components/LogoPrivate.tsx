interface LogoProps {
    className?: string;
}
const LogoPrivate = ({ className }: LogoProps) => {
    return (
        <div>
            <img src={'/images/LOOT.svg'} alt="logo" className={className} />
        </div>
    );
}

export default LogoPrivate;