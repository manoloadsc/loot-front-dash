import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface Props {
  link: string
}

export default function NoHaveProduct({ link }: Props){
  return (
    <DotLottieReact
    className="w-[50%]"
      src={link}
      autoplay
    />
  );
};