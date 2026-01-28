 export type StoryStep = {
  title: string;
  text: string;
};

export type Recipient = {
  nickname: string;
  insideJoke: string;
  story: StoryStep[];
  email: string;
};



export const recipients :Record<string, Recipient> = {
  ewami: {
    nickname: "Octoberryberry",
    insideJoke: "you always say you like intentionality",
    email: "ebenadex3008@gmail.com",
    story: [
      {
        title: "How it started",
        text: "We started talking when both of us were struggling with loneliness and being left by the one we thought cared. And what started as friends catching up with k-drama evolved into a beautiful connection.",
      },
      {
        title: "Why you matter",
        text: "You bring much joy and beauty just like the meaning and sound of your name.",
      },
      {
        title: "How I feel",
        text: "With you, things feel unscripted and honest.",
      },
    ],
  },

  deborah: {
    nickname: "Ayra starr✨✨",
    insideJoke: "you are made for soft life, i will see to it to give you one.",
    email: "ayomiposiebenezer08@gmail.com",
    story: [
      {
        title: "How it started",
        text: "It began with laughter that felt familiar, it began with a shared moment of eye contact.",
      },
      {
        title: "Why you matter",
        text: "You remind me to be me and conscious of the present, with you nothing feels forced, you matter because you are you.",
      },
      {
        title: "How I feel",
        text: "With you, i feel scared that you might not notice me and at the same time i feel lucky that you do notice me, with you everything feels like we're in our own world.",
      },
    ],
  },

  simi: {
    nickname: "Pablet",
    insideJoke: "it should be me and you in the video",
    email: "johndipeolu11@gmail.com",
    story: [
      {
        title: "How it started",
        text: "Do you remember the first time we met in PPL class, and how you motivated me while i was going for my presentation and how excited you were for me when i got back, then we went from watching friends to being friends.",
      },
      {
        title: "Why you matter",
        text: "You lift my mood when i speak with you, and your silence is very noticeable, not just randomly but imagining conversations involving us makes me smile about our future.",
      },
      {
        title: "How I feel",
        text: "I feel lighter when i talk to you , like some weight disappears and you make my heart feel at home.",
      },
    ],
  },

  adejoke: {
    nickname: "Hot Girl joke",
    insideJoke: "i am not romantic nor am i a sweet boy",
    email: "johndipeolu11@gmail.com",
    story: [
      {
        title: "How it started",
        text: "It began with taiwo on facebook, she introduced me to my best woman.",
      },
      {
        title: "Why you matter",
        text: "You are not just an option or attraction, you are someone i value extremely.",
      },
      {
        title: "How I feel",
        text: "with you every single step i have made has been worth it and you make me excited for the next chapter.",
      },
    ],
  },

  darasimi: {
    nickname: "My Baby",
    insideJoke: "Our first hug was awkward",
    email: "acesol144@gmail.com",
    story: [
      {
        title: "How it started",
        text: "Remember our first shared ride to my school, and i was basically staring at you all journey long while all along you were doing the same.",
      },
      {
        title: "Why you matter",
        text: "you matter in every way and you bring me out of my shell by giving me a new perspective on love.",
      },
      {
        title: "How I feel",
        text: "With you, i feel like i am on my toes and i don't know what is coming next.",
      },
    ],
  },
};
