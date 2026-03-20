import { setCategory } from '../redux/reducers/categorySlice';
import { useDispatch } from 'react-redux';

const DropDown = ({ title, options }) => {

    const dispatch = useDispatch();

    return (
        <div className="relative w-64 shrink-0 transition-transform duration-300 hover:scale-[1.02]">
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-400">
                <i className="ri-arrow-drop-down-line text-2xl"></i>
            </div>
            <select defaultValue="0" onChange={(e) => {
                dispatch(setCategory(e.target.value))
            }} className="w-full bg-zinc-900/80 backdrop-blur-md cursor-pointer hover:bg-zinc-800 transition-colors duration-200 font-medium appearance-none border border-zinc-700/50 text-white/90 text-[15px] px-5 py-3 rounded-xl uppercase tracking-wider focus:outline-none focus:border-rose-500/60 focus:ring-1 focus:ring-rose-500/30 shadow-lg">
                <option className="bg-zinc-900 text-zinc-500 font-medium uppercase" disabled>{title}</option>
                {options.map((op, i) => (<option key={i} className="bg-zinc-800 text-white font-medium py-2 uppercase" value={op}>
                    {op}</option>))}
            </select>
        </div>
    );
};

export default DropDown;
