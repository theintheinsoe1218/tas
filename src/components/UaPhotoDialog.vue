<template>
  <v-row no-gutters>
    <v-col cols="12" md="12">
      <v-toolbar dark color="primary pl-2 pr-2" density="compact">
        <v-toolbar-title>User Photo</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon dark @click="$emit('closePhotoDialog')">
          <v-icon>mdi-close-circle</v-icon>
        </v-btn>
      </v-toolbar>
    </v-col>
    <v-col cols="12" md="12" class="mt-5">
      <v-slide-y-transition mode="out-in">
        <v-row class="ml-2" key="brand-photo-content">
          <v-col cols="12" md="12">
            <input
              type="file"
              id="file"
              ref="file"
              @change="changeImage"
              class="file-input-anim"
            />
          </v-col>
          <v-col cols="12" md="12">
            <v-btn color="red" outlined @click="clickCancel()">Cancel</v-btn>
            <v-btn color="primary" outlined class="ml-2" @click="savePhoto()"
              >Save</v-btn
            >
          </v-col>
          <v-col cols="12" md="4" offset-md="4">
            <v-fade-transition mode="out-in">
              <v-img
                v-if="file"
                :src="file"
                alt="User Photo"
                width="350"
                cover
                :lazy="true"
                lass="mx-auto"
                key="user-photo-img"
              ></v-img>
            </v-fade-transition>
          </v-col>
        </v-row>
      </v-slide-y-transition>
    </v-col>
  </v-row>
</template>
<script>
import userService from "../service/UserAccountService";
import axios from "@/config";

export default {
  data: () => ({
    file: "",
  }),
  props: { user: Object },
  mounted: function () {
    console.log(this.user);

    this.file = this.user.photo
      ? `${axios.defaults.baseURL}/userphoto/${this.user.photo}.png`
      : "";
  },
  methods: {
    changeImage: function (e) {
      let image = e.target.files[0];
      let reader = new FileReader();
      reader.readAsDataURL(image);
      reader.onload = (e) => {
        this.file = e.target.result;
      };
    },

    savePhoto: function () {
      var formData = new FormData();
      formData.append("file", this.$refs.file.files[0]);
      userService
        .updateUserPhoto(formData, this.user)
        .then((response) => {
          this.$emit("closePhotoDialog");

          this.$emit("userListMethod");
        })
        .catch((error) => {
          this.$swal("မအောင်မြင်ပါ", error.response.data.message, "error");
        });
    },
    clickCancel: function () {
      this.file = "";
      this.$emit("closePhotoDialog");
    },
  },
  watch: {
    user: function (newUser) {
      this.file = newUser.photo
        ? `${axios.defaults.baseURL}/userphoto/${newUser.photo}.png`
        : "";
    },
  },
  components: {},
};
</script>
<style scoped>
.file-input-anim {
  transition: box-shadow 0.2s;
}
.file-input-anim:focus {
  box-shadow: 0 0 0 2px #1976d2;
}
</style>
