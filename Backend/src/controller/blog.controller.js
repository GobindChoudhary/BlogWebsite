import blogModel from "../models/blogSchema.js";

export const createBlogController = async (req, res) => {
  try {
    const { category, heading, content, hashTags, banner } = req.body;
    const author = req.user._id; // Get author from authenticated user
    console.log(req.body);
    // Validation
    if (!category || !heading || !content || !banner) {
      return res.status(400).json({
        success: false,
        message: "Category, heading, content, and banner are required",
      });
    }

    const newBlog = await blogModel.create({
      category,
      heading,
      content,
      hashTags: hashTags || [],
      author,
      banner,
      blogInfo: {
        likeCount: 0,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog: newBlog,
    });
  } catch (error) {
    console.error("Create Blog Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Server error during blog creation",
    });
  }
};

export const updateBlogController = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, heading, content, hashTags, banner } = req.body;

    const updateFields = {};

    if (category) updateFields.category = category;
    if (heading) updateFields.heading = heading;
    if (content) updateFields.content = content;
    if (hashTags) updateFields.hashTags = hashTags;
    if (banner) updateFields.banner = banner;

    const updatedBlog = await blogModel.findOneAndUpdate(
      { _id: id, author: req.user._id },
      { $set: updateFields },
      { new: true, runValidators: true },
    );

    if (!updatedBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found or not authorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteBlogController = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBlog = await blogModel.findOneAndDelete({
      _id: id,
      author: req.user._id,
    });

    if (!deletedBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found or not authorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      deletedBlog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Server error during deletion",
    });
  }
};

export const getBlogsControler = async (req, res) => {
  try {
    const blogs = await blogModel.find({}).populate("author").sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      totalBlogs: blogs.length,
      blogs,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error in fetching blogs",
      error,
    });
  }
};

export const getSingleBlogControler = async (req, res) => {
  const { id } = req.params;
  console.log(id);
  try {
    const blog = await blogModel.findById(id).populate("author").sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      blog,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error in fetching blog",
      error,
    });
  }
};
export const searchControler = async (req, res) => {
  const query = req.query.query; // Get the actual search term
  console.log("Search query:", query);

  if (!query) {
    return res.status(400).json({
      success: false,
      message: "Search query is required",
    });
  }

  try {
    const blog = await blogModel
      .find({
        $or: [
          { heading: { $regex: query, $options: "i" } },
          { category: { $regex: query, $options: "i" } },
          { hashTags: { $regex: query, $options: "i" } },
        ],
      })
      .populate("author")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      blog,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error in fetching blog",
      error,
    });
  }
};
