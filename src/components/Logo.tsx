import { colors } from "@/theme";
import Svg, { Path } from "react-native-svg";

interface LogoProps {
  width: number;
}

const Logo = ({ width }: LogoProps) => {
  return (
    <Svg
      width={width}
      height={(width * 96) / 440}
      viewBox="0 0 440 96"
      accessibilityLabel="WYA"
    >
      <Path
        fill={colors.text}
        d="M47.2 96L0 0L13.8 0L55.2 85.8L94.2 0L108.2 0L147.2 85.8L184.6 0L198.4 0L155.2 96L139.2 96L101.2 12.1L63.2 96Z"
      />
      <Path
        fill={colors.text}
        d="M262.6 96L262.6 56L208.6 0L224.6 0L268.6 47L312.6 0L328.6 0L274.6 56L274.6 96Z"
      />
      <Path
        fill={colors.text}
        d="M388.1 0L439.9 96L426.1 96L380.1 8.5L334.1 96L320.6 96L372.1 0Z"
      />
    </Svg>
  );
};

export default Logo;
