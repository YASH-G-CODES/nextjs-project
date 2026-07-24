import React from "react";

export default function ProductCard() {
  return (
    <figure className="bg-white rounded-lg shadow-md p-4 ">
      <div className="items-center text-center justify-center  ">
        <img
          src="https://www.godrejproperties.com/_next/image?url=https%3A%2F%2Fgplwebsitecdnblob.blob.core.windows.net%2Fgodrej-cdn%2FImages%2Fmahalaxmi-web-p-1920x900-03-copy-cmh3arqkp0006wuphhgb3a5fb-cmrjc61ag000w13phan3e2tsh.webp&w=1600&q=50"
          alt=""
        ></img>

        <h3> Y1</h3>
        <p>Lorem ipsum dolor sit amet.</p>

        <button
          type="button"
          className="mt-5 inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm"
        >
          View Project <span aria-hidden="true">→</span>
        </button>
      </div>
    </figure>
  );
}
