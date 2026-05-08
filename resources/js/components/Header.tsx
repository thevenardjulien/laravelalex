import logo from '@/../images/logo.webp';

export default function Header() {
    return (
        <div className="flex items-center justify-between">
            <img
                src={logo}
                alt="logo"
                width={50}
                height={50}
                className="rounded-full"
            />
            <div>Menu Burger</div>
        </div>
    );
}
