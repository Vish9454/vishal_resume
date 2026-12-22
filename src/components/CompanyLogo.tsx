interface CompanyLogoProps {
  companyId: string;
}

export function CompanyLogo({ companyId }: CompanyLogoProps) {
  switch (companyId) {
    case 'citi-bank':
      return (
        <svg
          viewBox="0 0 92 42"
          className="h-9 w-auto"
          role="img"
          aria-label="Citi Bank logo"
        >
          <path
            d="M36 16 C44 6, 58 6, 66 16"
            fill="none"
            stroke="#D9272E"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text
            x="46"
            y="36"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="26"
            fontWeight="700"
            letterSpacing="-0.5"
            fill="#003B70"
          >
            citi
          </text>
        </svg>
      );

    case 'publicis-sapient':
      return (
        <svg
          viewBox="0 0 156 36"
          className="h-8 w-auto"
          role="img"
          aria-label="Publicis Sapient logo"
        >
          <circle cx="14" cy="18" r="11" fill="#FE414D" />
          <path
            d="M10 18 L14 12 L18 18 L14 24 Z"
            fill="#FFFFFF"
          />
          <text
            x="32"
            y="16"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="12"
            fontWeight="700"
            letterSpacing="0.2"
            fill="#0F172A"
          >
            publicis
          </text>
          <text
            x="32"
            y="29"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="12"
            fontWeight="700"
            letterSpacing="0.2"
            fill="#0F172A"
          >
            sapient
          </text>
        </svg>
      );

    case 'bank-of-america':
      return (
        <svg
          viewBox="0 0 218 36"
          className="h-7 w-auto"
          role="img"
          aria-label="Bank of America logo"
        >
          <text
            x="0"
            y="24"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="14.5"
            fontWeight="700"
            letterSpacing="0.8"
            fill="#012169"
          >
            BANK OF AMERICA
          </text>
          <g transform="translate(160, 7)">
            {/* Blue left flag strokes */}
            <path
              d="M2 15.5 C9 11.2, 17 8.4, 24.5 6.8 L27.8 8.3 C20.2 10.1, 12.2 13, 5.2 17.5 Z"
              fill="#012169"
            />
            <path
              d="M8.5 19.2 C15.5 14.8, 23.2 12, 31 10.3 L34.2 11.8 C26.4 13.7, 18.6 16.6, 11.7 21.2 Z"
              fill="#012169"
            />
            {/* Red right flag strokes */}
            <path
              d="M17.5 6.4 C24.2 4.3, 31.2 3.1, 37.8 2.6 L40.6 4.1 C33.8 4.8, 27 6.1, 20.4 8.2 Z"
              fill="#E31837"
            />
            <path
              d="M25 9.8 C31.8 7.5, 39 6.1, 46 5.4 L49 7 C42 7.9, 34.8 9.4, 28 11.8 Z"
              fill="#E31837"
            />
            <path
              d="M18.6 22.8 C26.8 17.8, 36.2 14.3, 45.8 12.2 L49.8 14.2 C39.8 16.5, 30.2 20.1, 21.8 25.2 Z"
              fill="#E31837"
            />
          </g>
        </svg>
      );

    case 'connectwise':
      return (
        <svg
          viewBox="0 0 156 34"
          className="h-7 w-auto"
          role="img"
          aria-label="ConnectWise logo"
        >
          <path
            d="M4 22 L12 8 L20 22 L16 22 L12 15 L8 22 Z"
            fill="#005CB9"
          />
          <path
            d="M14 22 L22 8 L30 22 L26 22 L22 15 L18 22 Z"
            fill="#00A3E0"
          />
          <text
            x="36"
            y="22"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="15"
            fontWeight="700"
            letterSpacing="-0.2"
            fill="#0B2D52"
          >
            Connect<tspan fill="#005CB9">Wise</tspan>
          </text>
        </svg>
      );

    case 'algoworks':
      return (
        <svg
          viewBox="0 0 142 34"
          className="h-7 w-auto"
          role="img"
          aria-label="Algoworks logo"
        >
          <path d="M6 25 L16 7 L26 25 H20 L16 17 L12 25 Z" fill="#D62828" />
          <circle cx="16" cy="24" r="2.2" fill="#0F172A" />
          <text
            x="33"
            y="23"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="-0.3"
            fill="#0F172A"
          >
            algo<tspan fill="#D62828">works</tspan>
          </text>
        </svg>
      );

    case 'ameyo':
      return (
        <svg
          viewBox="0 0 124 34"
          className="h-7 w-auto"
          role="img"
          aria-label="Ameyo Soft Solutions logo"
        >
          <circle cx="14" cy="17" r="10" fill="none" stroke="#F58220" strokeWidth="3.5" />
          <path
            d="M14 7 A10 10 0 0 1 24 17"
            fill="none"
            stroke="#0B4F8A"
            strokeWidth="3.5"
          />
          <text
            x="32"
            y="23"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="17"
            fontWeight="700"
            letterSpacing="-0.2"
            fill="#0B4F8A"
          >
            ameyo
          </text>
        </svg>
      );

    default:
      return null;
  }
}
