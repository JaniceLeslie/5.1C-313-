import React, { useState } from "react";
import "../styles/NewPostpage.css";

export default function NewPostPage() {
  const [postType, setPostType] = useState("question");

  return (
    <div className="wrapper">
      {/* Title Bar */}
      <div className="bar bar-title">New Post</div>

      {/* Post type selection */}
      <div className="row">
        <span className="row-label">Select Post Type:</span>
        <label className="radio">
          <input
            type="radio"
            name="postType"
            value="question"
            checked={postType === "question"}
            onChange={() => setPostType("question")}
          />
          Question
        </label>
        <label className="radio">
          <input
            type="radio"
            name="postType"
            value="article"
            checked={postType === "article"}
            onChange={() => setPostType("article")}
          />
          Article
        </label>
      </div>

      {/* Subtitle */}
      <div className="bar bar-sub">What do you want to ask or share</div>

      {/* Helper Box */}
      <div className="helper">
        This section is designed based on the type of the post. It could be
        developed by conditional rendering.{" "}
        <span className="helper-red">
          {postType === "question"
            ? "For post a question, the following section would be appeared."
            : "For post an article, the following section would be appeared."}
        </span>
      </div>

      {/* Form */}
      <form className="form">
        {postType === "question" ? (
          <>
            <div className="field">
              <label className="field-label">Title</label>
              <input
                type="text"
                className="input"
                placeholder="Start your question with how, what, why, etc."
              />
            </div>
            <div className="field">
              <label className="field-label">Describe your problem</label>
              <textarea className="textarea" />
            </div>
            <div className="field">
              <label className="field-label">Tags</label>
              <input
                type="text"
                className="input"
                placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"
              />
            </div>
          </>
        ) : (
          <>
            <div className="field">
              <label className="field-label">Title</label>
              <input
                type="text"
                className="input"
                placeholder="Enter a descriptive title"
              />
            </div>
            <div className="field">
              <label className="field-label">Abstract</label>
              <input
                type="text"
                className="input"
                placeholder="Enter a 1-paragraph abstract"
              />
            </div>
            <div className="field">
              <label className="field-label">Article Text</label>
              <textarea
                className="textarea"
                placeholder="Enter your article text"
              />
            </div>
            <div className="field">
              <label className="field-label">Tags</label>
              <input
                type="text"
                className="input"
                placeholder="Please add up to 3 tags to describe what your article is about e.g., Java"
              />
            </div>
          </>
        )}

        {/* Post button */}
        <div className="actions">
          <button type="submit" className="post">
            Post
          </button>
        </div>
      </form>
    </div>
  );
}
