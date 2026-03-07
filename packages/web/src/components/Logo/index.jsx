import * as React from 'react';

import CustomLogo from 'components/CustomLogo/index.ee';
import DefaultLogo from 'components/DefaultLogo';
import useAutomatischConfig from 'hooks/useAutomatischConfig';

const Logo = () => {
  // const { data: configData, isLoading } = useAutomatischConfig();
  // const config = configData?.data;
  // const logoSvgData = config?.logoSvgData;

  // if (isLoading && !logoSvgData) return <React.Fragment />;

  // if (logoSvgData) return <CustomLogo />;

  // return <DefaultLogo />;
  return (
    <div className="">
   <img
      style={{
        height:'5.5rem'
      }}
      src={`https://clicarity.s3.eu-north-1.amazonaws.com/logo.png`}
     />
    </div>
  );
};

export default Logo;
