import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface Props {
    link: string
}

export default function NotRetroactive({ link }: Props) {
    return (
        <DotLottieReact
            className="w-[70%] -mt-20"
            src={link}
            autoplay
        />
    );
};