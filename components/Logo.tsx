import { memo } from 'react';
import ProgressiveImage from './ProgressiveImage';

type LogoProps = {
  className?: string;
  loading?: 'eager' | 'lazy';
}

const Logo = ({ className = 'h-32 w-32', loading = 'lazy' }: LogoProps) => {
  const logoSrc = "https://res.cloudinary.com/dk7xc62f3/image/upload/w_400,c_limit,f_auto,q_auto,dpr_auto/548220619_17925097788133310_8119489059423218193_n_mwosox";

  return (
    <div>
      <ProgressiveImage
        src={logoSrc}
        alt="شعار عيادة ذا ون"
        className={`${className} rounded-full object-cover`}
        loading={loading}
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      />
    </div>
  );
};

export default memo(Logo);