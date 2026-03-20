// src/constants/routes.ts

// Danh sách các đường dẫn trong app
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    PROFILE: '/profile',
    EXPLORE: '/explore',
    ABOUT: '/about',
    COMMUNITY: '/community',
    DETAILS: '/details'
};

export const API_ROUTES = {
// Community routes
    POST: '/api/community/posts/', 
        // upload new post: / : get all posts
        // get all posts: /all 
        // get post by id: /:id
    COMMENT: '/api/community/comments/', 
        // upload new comment: /

// Chat routes
    CHAT: '/api/chat/', 
        // get all chats by id: /:MaND
        // get detail chat by id: /:MaND/:MaBoxChat
};


export default {
    ROUTES,
    API_ROUTES
};
