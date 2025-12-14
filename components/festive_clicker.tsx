import Image from "next/image";



type ChristmasGudetamaClickProps = {
    onClick: () => void;
};

export default function ChristmasGudetamaClick({ onClick }: ChristmasGudetamaClickProps) {
    return (
        <button onClick={onClick}>
            <Image src="/ChristmasGudetama.png" width={500} height={500} alt="Christmas Gudetama"/>
        </button>
    )
}
