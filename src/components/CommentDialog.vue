<template>
  <v-row no-gutters>
    <v-col cols="12">
      <v-toolbar dark color="primary " class="pl-2 pr-2" density="compact">
        <v-toolbar-title>Comment</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon dark @click="$emit('closeDialog')">
          <v-icon>mdi-close-circle</v-icon>
        </v-btn>
      </v-toolbar>
    </v-col>
    <v-col
      cols="12"
      md="12"
      class="px-2 pt-1"
      style="height: 80vh; overflow-y: auto; position: relative"
    >
      <div style="padding-bottom: 50px">
        <v-card
          v-for="(comment, index) in commentList"
          :key="index"
          class="mb-2"
          variant="outlined"
        >
          <v-card-title class="d-flex justify-center align-center">
            <img
              :src="comment?.photo || '/info/userimage.png'"
              alt="User Photo"
              width="50"
              height="50"
              style="border-radius: 50%; object-fit: cover"
            />
            <span class="font-weight-bold ml-2">
              {{ comment.userAccountDto?.userName }}
            </span>
            <v-spacer></v-spacer>
            <span class="grey--text text--darken-1" style="font-size: 12px">
              {{ comment?.date }}
            </span>
          </v-card-title>
          <v-card-text class="pl-9 ml-10 mt-3">
            {{ comment.description }}
          </v-card-text>
        </v-card>
      </div>
    </v-col>
    <v-col class="message">
      <v-card class="d-flex align-center" flat elevation="10">
        <v-card-text class="mt-5">
          <v-textarea
            v-model="commentDto.description"
            label="Message..."
            rows="1"
            auto-grow
            outlined
          ></v-textarea>
        </v-card-text>
        <v-card-actions>
          <v-btn
            class="bg-primary rounded-lg"
            :disabled="!commentDto.description"
            @click="saveComment"
          >
            SAVE
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import commentService from "../service/CommentService";
export default {
  data: () => ({
    selectedOne: -1,
    name: false,
    commentList: [],
    commentDto: {},
  }),
  props: { taskId: Number },
  mounted: function () {
    this.getCommentList();
  },
  methods: {
    getCommentList() {
      commentService
        .getCommentList(this.taskId)
        .then((response) => {
          this.commentList.splice(0);
          this.commentList = [...response];
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    saveComment() {
      console.log(this.loginUser?.userId);
      this.commentDto = {
        ...this.commentDto,
        userAccountDto: { userAccountId: this.loginUser?.userId },
        taskId: this.taskId,
      };

      commentService
        .addComment(this.commentDto)
        .then((response) => {
          this.getCommentList();
          this.commentDto = {};
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
  },
  watch: {},
  computed: {
    loginUser() {
      const user = JSON.parse(localStorage.getItem("loginUser"));
      return user ? user : {};
    },
  },
  components: {},
};
</script>
<style scoped>
table,
th,
td {
  border: 1px solid rgb(215, 215, 215);
  border-collapse: collapse;
  padding: 0 1px !important;
}

.login-full {
  height: 92vh;
}
.information-window-v-sheet {
  height: 100vh !important;
  overflow-x: scroll;
}

.message {
  position: absolute !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  background: #fff !important;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04) !important;
}
</style>
