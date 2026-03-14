const Contact = () => <div className="w-full flex flex-col items-center justify-center py-20 bg-black text-white">
    <h1 className="text-5xl font-bold mb-10 tracking-wide">Follow Me</h1>
    <div className="flex gap-10 text-lg font-medium">
        <a href="https://github.com/shivamerndev" className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-purple-200 hover:text-black transition-all duration-300">
            <i class="ri-github-line"></i> GitHub
        </a>
        <a href="https://www.linkedin.com/in/shivam-verma-524b073a4/" className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-blue-200 hover:text-black transition-all duration-300">
            <i class="ri-linkedin-box-fill"></i>    LinkedIn
        </a>
    </div>
</div>

export default Contact