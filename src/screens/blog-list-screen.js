import React, { useState, useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import blogger from "../api/blogger";

import { PostCard } from "../components/blog-post-card";
import { LoadingComponent } from "../components/loading-component";

export const BlogListScreen = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState("");
  const [pageToken, setPageToken] = useState("");
  const [nextLoading, setNextLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getPosts();
  }, []);
  const getPosts = async () => {
    try {
      const allposts = await blogger.get("/posts", {
        params: {
          key: "AIzaSyAeXYmuEGaI6QmsLgDwHzXWWZeb0EmnR44",
          maxResults: 5,
          fetchImages: true,
        },
      });
      setPageToken(allposts.data.nextPageToken);
      setPosts(allposts.data.items);
      setIsLoading(false);
    } catch (error) {
      setErr(error.message.toString());
      setIsLoading(false);
      console.log(error.message);
    }
  };
  const getNextPosts = async () => {
    if (pageToken) {
      try {
        setNextLoading(true);
        const response = await blogger.get("/posts", {
          params: {
            key: "AIzaSyAeXYmuEGaI6QmsLgDwHzXWWZeb0EmnR44",
            maxResults: 5,
            pageToken: pageToken,
            fetchImages: true,
          },
        });
        setPosts([...posts, ...response.data.items]);
        setNextLoading(false);
        setPageToken(response.data.nextPageToken);
      } catch (e) {
        console.log(e);
        setNextLoading(false);
      }
    }
  };

  const FooterLoading = nextLoading ? (
    <ActivityIndicator color="gray" style={{ padding: 5 }} />
  ) : null;

  if (isLoading) {
    return <LoadingComponent />;
  }
  if (err) {
    return (
      <View>
        <Text style={{ textAlign: "center", color: "red", padding: 4 }}>
          {err}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ backgroundColor: "#ccc" }}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          return (
            <PostCard
              post={item}
              postList={posts}
              nextLoading={nextLoading}
              pageToken={pageToken}
              setNextLoading={setNextLoading}
              getNextPosts={getNextPosts}
              index={index}
            />
          );
        }}
        ListFooterComponent={FooterLoading}
        onEndReached={getNextPosts}
        onEndReachedThreshold={0}
        initialNumToRender={5}
        removeClippedSubviews={true}
      />
    </View>
  );
};
