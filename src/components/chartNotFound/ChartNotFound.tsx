import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface Props {
    link: string
}

export default function ChartNotFound({ link } : Props){
  return (
    <DotLottieReact
      className='w-[40%] -mt-8'
      src={link}
      loop
      autoplay
    />
  );
};