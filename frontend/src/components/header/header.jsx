import { Logo, Search, CatalogButton } from './components';

const headerStyle =
	'app-color flex justify-between fixed top-0 w-[1200px] h-[140px] z-10';

export const Header = () => {
	return (
		<div className={headerStyle}>
			<Logo />
			<div className="flex flex-col justify-center">
				<Search />
				<CatalogButton />
			</div>
			{/* <ControlPanel /> */}
		</div>
	);
};
// flex w-full bg-amber-100 top-0
