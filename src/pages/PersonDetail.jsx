import React, { useEffect, useState } from "react";
import {HorizontalCards} from "../components";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asyncloadperson, removeperson } from "../redux/actions/peopleActions";

const PersonDetail = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch();
  let { id } = useParams();
  let personDetail = useSelector((state) => state.person.value);
  let cast = personDetail && personDetail.moviecredits.cast;
  let paras = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo eligendi perspiciatis id doloremque odit illum in debitis ullam totam harum facere non nisi, quam accusantium. Quo odit laborum recusandae asperiores veritatis eos architecto error facere minima, at quaerat tempore culpa quod vero fugit dolor enim non iure consequatur illo soluta? Provident mollitia quo enim excepturi hic voluptatem dolorem ipsa similique? Aperiam molestias consectetur quasi illo iste odit, rem ipsa reiciendis, soluta pariatur autem? Accusantium, repellendus quaerat eaque aut totam magnam assumenda ducimus ex numquam nisi laborum unde. Ipsam ratione dolor iusto, fugit expedita cupiditate veritatis nesciunt quos modi odit harum accusantium eaque quia inventore voluptate rem quam. Maiores a possimus deserunt, aperiam perspiciatis rem atque officia similique officiis facere quia aspernatur, libero incidunt, nesciunt molestias? Veritatis, quae! Magnam dolor doloribus, saepe error dolores, maxime consequuntur assumenda voluptatibus non est praesentium porro totam eveniet minima? Minima iure natus repudiandae tenetur quaerat eum molestias obcaecati explicabo architecto temporibus dolor quae voluptatum rem totam, ipsa unde placeat veritatis ullam numquam, dolores vero voluptas similique ut. Praesentium, voluptate distinctio. Illum labore dicta sunt suscipit explicabo id laboriosam cum dignissimos hic magnam assumenda ipsum voluptas vitae maxime quod sequi, corrupti repellendus nulla harum obcaecati iste.'
    let [para, setpara] = useState(paras);
  let swich = 1;
  let shownormal = () => {
    if (swich == 0) {
      let lesspara = paras.split(" ").slice(0, 100).join(" ");
      setpara(lesspara);
      swich = 1;
    } else {
      setpara(paras);
      swich = 0;
    }
  };

  useEffect(() => {
    dispatch(asyncloadperson(id));
    return () => {
      dispatch(removeperson());
    };
  }, [id]);

  return (
    personDetail && (
      <div className=" w-full">
        <i
          onClick={() => navigate(-1)}
          className="ri-arrow-left-line hover:text-red-500 w-10 px-2 left-30 top-4  absolute text-xl font-semibold cursor-pointer"
        ></i>
        <div className="h-full w-full bg-black px-[8vw] py-[5vw]">
          <div className="h-fit w-full  flex ">
            <div className="w-[20vw] rounded overflow-hidden">
              <img
                className="h-90 "
                src={`https://image.tmdb.org/t/p/original/${personDetail.detail.profile_path}`}
                alt=""
              />
              <div className="w-full h-2/3 capitalize">
                <hr className="text-gray-400 mt-4 w-[16vw]" />
                <nav className="absolut gap-4  flex  justify-center bg-re-500 text-2xl cursor-pointer w-2/3 top-4 left-[7%] z-10 ">
                  <a
                    target="_blank"
                    href={`https://www.facebook.com/${personDetail.externalid.facebook_id}`}
                  >
                    <i className="ri-facebook-circle-fill"></i>
                  </a>
                  <a
                    target="_blank"
                    href={`https://www.instagram.com/${personDetail.externalid.instagram_id}`}
                  >
                    <i className="ri-instagram-fill"></i>
                  </a>
                  <a
                    target="_blank"
                    href={`https://www.tiktok.com/${personDetail.externalid.tiktok_id}`}
                  >
                    <i className="ri-tiktok-fill"></i>
                  </a>
                  <a
                    target="_blank"
                    href={`https://x.com/${personDetail.externalid.twitter_id}`}
                  >
                    <i className="ri-twitter-x-line"></i>
                  </a>
                </nav>
                <h1 className=" mb-1 capitalize font-bold text-xl">
                  personal info
                </h1>
                <p className=" font-semibold text-xl">
                  know for
                  <span className="text-sm text-amber-500">
                    {personDetail.detail.known_for_department}
                  </span>
                </p>
                <p className=" font-semibold text-xl">
                  also known as
                  <span className="text-sm text-amber-500">
                    {personDetail.detail.also_known_as[0]}
                  </span>
                </p>
                <p className=" font-semibold text-xl">
                  gender
                  <span className="text-sm text-amber-500">
                    {personDetail.detail.gender == 1 ? "female" : "male"}
                  </span>
                </p>
                <p className=" font-semibold text-xl">
                  Birthday
                  <span className="text-sm text-amber-500">
                    {personDetail.detail.birthday}
                  </span>
                </p>
                <p className=" font-semibold text-xl">
                  death day
                  <span className="text-sm text-amber-500">
                    {personDetail.detail.deathday == null && "Alive"}
                  </span>
                </p>
                <p className="font-semibold">
                  place of birth
                  <span className="text-sm text-amber-500">
                    {personDetail.detail.place_of_birth}
                  </span>
                </p>
              </div>
            </div>
            <div className=" w-[75%] ml-4 ">
              <h1 className="font-extrabold text-5xl capitalize ">
                {personDetail.detail.name}
              </h1>
              <h1 className="text-2xl font-semibold mt-4">Biography</h1>
              <p className="my-2">
                {para}
                <span
                  onClick={shownormal}
                  className="text-blue-400 font-light cursor-pointer"
                >
                  {" "}
                  more..
                </span>
              </p>
              <h1 className="text-2xl font-semibold capitalize">known for </h1>
              <HorizontalCards data={cast} type="movie" />
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default PersonDetail;
