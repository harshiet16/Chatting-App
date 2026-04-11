import { useTheme } from "../../context/ThemeContext";
import { IoColorPaletteOutline } from "react-icons/io5";

const themes = ["winter", "dark", "cupcake", "retro", "luxury", "dracula", "cyberpunk"];

const ThemeToggle = () => {
	const { theme, setTheme } = useTheme();

	return (
		<div className='dropdown dropdown-top dropdown-end mb-2'>
			<div tabIndex={0} role='button' className='btn btn-ghost btn-circle btn-sm'>
				<IoColorPaletteOutline className='text-xl text-slate-300' title='Change Theme' />
			</div>
			<ul tabIndex={0} className='dropdown-content z-[100] menu p-2 shadow bg-base-300 rounded-box w-52 overflow-y-auto max-h-60'>
				{themes.map((t) => (
					<li key={t}>
						<button
							className={`capitalize ${theme === t ? "active" : ""}`}
							onClick={() => setTheme(t)}
						>
							{t}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default ThemeToggle;
