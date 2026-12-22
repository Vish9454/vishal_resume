interface CompanyLogoProps {
  companyId: string;
}

export function CompanyLogo({ companyId }: CompanyLogoProps) {
  const base = `${import.meta.env.BASE_URL}assets/logos`;

  switch (companyId) {
    case 'citi-bank':
      return (
        <img
          src={`${base}/citi.svg`}
          alt="Citi Bank"
          className="h-9 w-auto object-contain"
        />
      );

    case 'publicis-sapient':
      return (
        <img
          src={`${base}/publicis-sapient.svg`}
          alt="Publicis Sapient"
          className="h-11 w-auto object-contain"
        />
      );

    case 'bank-of-america':
      return (
        <img
          src={`${base}/bank-of-america.svg`}
          alt="Bank of America"
          className="h-6 w-auto object-contain"
        />
      );

    case 'connectwise':
      return (
        <div className="h-8 w-[168px] overflow-hidden">
          <img
            src={`${base}/connectwise.png`}
            alt="ConnectWise"
            className="h-full w-full object-cover object-center"
          />
        </div>
      );

    case 'algoworks':
      return (
        <div className="inline-flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F172A] p-1">
            <img
              src={`${base}/algoworks.svg`}
              alt="Algoworks"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-[17px] font-bold tracking-tight text-[#0F172A]">
            algoworks
          </span>
        </div>
      );

    case 'ameyo':
      return (
        <img
          src={`${base}/ameyo.png`}
          alt="Ameyo Soft Solutions"
          className="h-8 w-auto object-contain"
        />
      );

    default:
      return null;
  }
}
