import React, { useOptimistic, useState, useTransition } from "react";

// Simulates a slow network request
const updateLikesInDb = async (newCount) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (Math.random() < 0.2) {
    throw new Error("Network error");
  }
  return newCount;
};

function LikeButton() {
  const [likeCount, setLikeCount] = useState(100);
  const [optimisticCount, addOptimisticCount] = useOptimistic(
    likeCount,
    (likeCount) => {
      return likeCount + 1;
    },
  );
  const [isPending, startTransition] = useTransition();
  return (
    <>
      <button
        onClick={async () => {
          startTransition(async () => {
            addOptimisticCount();
            try {
              const updatedLieks = await updateLikesInDb(likeCount + 1);
              setLikeCount(updatedLieks);
            } catch (e) {
              console.log(e);
            }
          });
        }}
      >
        {optimisticCount} Likes
      </button>
    </>
  );
}

function OptimisticDemo() {
  return (
    <div>
      <LikeButton />
    </div>
  );
}

export default OptimisticDemo;
