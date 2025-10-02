import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Kelompok: ThreeSome
        Satriyo Tharikh dan Ridho
      </h1>
      <img width={150} src="https://img.lovepik.com/original_origin_pic/18/06/23/1338242ad343bd15f8827227abc94609.png_wh860.png" alt="Hero" />
      <p className="mb-4">
        {`Tiga orang sedang besama-sama berswafoto tiga orang itu bernama:Feman,narkan,Hasnan. mereka sedang reuni masalah warisan rumah, dan siapa yang berhak mendapatkan hak paten peman sebagai anak dari hasnan dan narkan.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
