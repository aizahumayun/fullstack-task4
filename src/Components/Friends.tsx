import React, { useState } from "react";

const Friends = () => {
  const [friends, setFriends] = useState<string[]>([]);
  const [nameInput, setNameInput] = useState<string>(""); // for input box value
  const [removeInput, setRemoveInput] = useState<string>(""); // for removing
  const [isSortedAsc, setIsSortedAsc] = useState<boolean>(true); //for sorting asc
  const [searchFriend, setSearchFriend] = useState<string>(""); // for searching friend
  const addInMiddle = () => {
    const midIdx = Math.floor(friends.length / 2);
    const newList = [
      ...friends.slice(0, midIdx),
      nameInput,
      ...friends.slice(midIdx),
    ];
    setFriends(newList);
    setNameInput(''); // clear input field after adding
  };
  const removeFromMiddle = () => {
    if (friends.length === 0) return;
    const mid = Math.floor(friends.length / 2);
    const newList = [...friends.slice(0, mid), ...friends.slice(mid + 1)];
    setFriends(newList);
  };
  const removeParticular = () => {
    // remove particular friend by name
    const newList = friends.filter((friend) => friend.toLowerCase() !== removeInput.toLowerCase());
    setFriends(newList);
    setRemoveInput(''); // clear input field after removal
  };
  const searchingFriend = () => {
    // search friend by name
    const found = friends.some((friend) => friend.toLowerCase() === searchFriend.toLowerCase())
    if (found) {
      setSearchFriend(`${searchFriend} is in the list`);
    } else {
      setSearchFriend(`${searchFriend} is not in the list`);
    }
  };
  const handleSort = () => {
    const sortedFriends = [...friends].sort();
    if (!isSortedAsc) sortedFriends.reverse();
    setFriends(sortedFriends);
    setIsSortedAsc(!isSortedAsc);
  };
  return (
    <div className="bg-amber-50 h-md w-lg p-5 flex flex-col items-center justify-center shadow-lg rounded-lg m-4">
      <h2 className="font-bold text-lg mb-2">Friends</h2>
      <p className="text-gray-500 font-medium mt-2">
        {friends.length === 0 ? "No Friends, I'm so lonely" : friends.join(" , ")}
      </p>
      <input
        className="border-2 border-gray-500 rounded p-2 m-2 focus:outline-black w-full"
        type="text"
        placeholder="Friend name"
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
      />
      <div className="flex gap-1 flex-wrap">
        <button
          className="bg-blue-500 text-white font-bold rounded p-2 m-2"
          onClick={() => {
            setFriends([nameInput, ...friends]);
            setNameInput(''); // clear input after adding
          }}
        >
          Add at Beginning
        </button>
        <button
          className="bg-blue-500 text-white font-bold rounded p-2 m-2"
          onClick={addInMiddle}
        >
          Add in Middle
        </button>
        <button
          className="bg-blue-500 text-white font-bold rounded p-2 m-2"
          onClick={() =>{setFriends([...friends, nameInput]); setNameInput('')} }
        >
          Add at End
        </button>
        <button
          className="bg-blue-500 text-white font-bold rounded p-2 m-2"
          onClick={() => { setFriends(friends.slice(1)); setNameInput('')}}
        >
          Remove from Beginning
        </button>
        <button
          className="bg-blue-500 text-white font-bold rounded p-2 m-2"
          onClick={removeFromMiddle}
        >
          Remove from Middle
        </button>
        <button
          className="bg-blue-500 text-white font-bold rounded p-2 m-2"
          onClick={() => {setFriends(friends.slice(0, -1)); setNameInput('')}}
        >
          Remove From End
        </button>
      </div>
      <input
        className="border-2 border-gray-500 rounded p-2 m-2 focus:outline-black w-full"
        type="text"
        placeholder="Friend to remove" value={removeInput} onChange={(e) => setRemoveInput(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white font-bold rounded p-2 m-2 w-full"
        onClick={removeParticular}
      >
        Remove Friend
      </button>

      <input
        className="border-2 border-gray-500 rounded p-2 m-2 focus:outline-black w-full"
        type="text"
        placeholder="Search Friend" value={searchFriend} onChange={(e) => setSearchFriend(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white font-bold rounded p-2 m-2 w-full"
        onClick={searchingFriend}
      >
        Search
      </button>
      <p className="text-gray-500 font-medium mt-2">{searchFriend}</p>
      <button
        className="bg-blue-500 text-white font-bold rounded p-2 m-2"
        onClick={handleSort}
      >
        Sort / Reverse Sort
      </button>
    </div>
  );
};

export default Friends;
