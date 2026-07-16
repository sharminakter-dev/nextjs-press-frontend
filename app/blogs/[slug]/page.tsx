import DislikeButton from '@/app/ui/DislikeButton';

const BlogPageSlug = async(
    {params} : {
  params: Promise<{ slug: string }>
}
) => {
    const {slug} = await params;

  return (
    <div>BlogPageSlug: {slug} <br/>
    
      <DislikeButton blogSlug= {slug} />

    </div>
  )
}

export default BlogPageSlug