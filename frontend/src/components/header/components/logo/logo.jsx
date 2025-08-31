import logo from '../../../../assets/logo.png';
const smallTextStyle = 'font-[Roboto] text-center flex flex-col font-bold';

export const Logo = () => {
	return (
		<div className="flex">
			<img className="h-full w-[120px]" src={logo} alt="Логотип" />
			<div className="flex flex-col justify-center">
				<div className="font-ruslan text-3xl text-center h-full flex items-center">
					ШЕЛЕЗЯКА
				</div>
				<div className={smallTextStyle}>
					<span>ПЛАНЕТА</span>
					<span>комплектующих</span>
					<span>для компьютера</span>
				</div>
			</div>
		</div>
	);
};
