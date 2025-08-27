const myLinks = [
  {
    title: "GitHub",
    url: "https://www.github.com/vipinAlways",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/vipin-tiwari-a16556250?utm_source=share&utm_campaign=share_via&utm_content=profile",
  },
];

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 ">
      <a className="" href="https://www.itsvipin.me" target="_blank">Made By Vipin</a>
      <div className="flex gap-3 items-center">
        {myLinks.map((links, index) => (
          <a href={links.url} key={index} className="rounded-md p-2 bg-[#A0AEC0]  ">
            {links.title}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Loader;
