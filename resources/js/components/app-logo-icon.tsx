
export default function AppLogoIcon({
    className,
    ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/images/didhlogo.png"
            alt="Digos Doctors' Hospital, Inc."
            className={className}
            {...props}
        />
    );
}
