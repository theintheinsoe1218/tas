<template>
  <v-row no-gutters>
    <v-col cols="12">
      <v-toolbar
        dark
        color="primary"
        class="pl-2 pr-2 fixed-toolbar"
        density="compact"
      >
        <v-toolbar-title>Photos</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon dark @click="$emit('closeDialog')">
          <v-icon>mdi-close-circle</v-icon>
        </v-btn>
      </v-toolbar>
    </v-col>
    <v-col cols="12" class="px-5 pt-3">
      <v-row no-gutters>
        <v-col cols="12" class="py-3">
          <h2 class="mb-3">
            <v-icon color="indigo-darken-2" size="28" class="">
              mdi-image-outline
            </v-icon>
            Old Photos
          </h2>
          <v-row dense>
            <v-col
              v-for="(photo, index) in photoList"
              :key="index"
              cols="6"
              sm="4"
              md="2"
              class="pa-1"
            >
              <v-card
                outlined
                class="rounded-lg"
                @click="openPreview(photo.photoName)"
              >
                <v-img
                  :src="showImage(photo.photoName)"
                  height="200"
                  cover
                ></v-img>
              </v-card>
            </v-col>
            <v-col v-if="!photoList.length" cols="12" class="text-center py-5">
              <span class="text-grey">No photos uploaded yet.</span>
            </v-col>
          </v-row>
        </v-col>

        <v-col cols="12" class="py-3">
          <h2 class="mb-3">
            <v-icon color="indigo-darken-2" size="28" class="mr-2">
              mdi-image-outline </v-icon
            >New Photos
          </h2>
          <v-row no-gutters style="padding-bottom: 200px">
            <v-col
              v-for="(photo, index) in previewPhotos"
              :key="index"
              cols="6"
              sm="4"
              md="2"
              class="pa-1"
            >
              <v-card outlined class="rounded-lg overflow-hidden">
                <v-img :src="photo" height="200" cover></v-img>
              </v-card>
            </v-col>
            <v-col
              v-if="!previewPhotos.length"
              cols="12"
              class="text-center py-5"
            >
              <span class="text-grey">No new photos selected.</span>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-col>

    <v-col cols="12" class="message">
      <v-card class="pa-3" flat elevation="10">
        <div class="d-flex flex-column align-center">
          <v-file-input
            v-model="selectedFiles"
            label="Select Photos"
            multiple
            accept="image/*"
            prepend-icon="mdi-camera"
            chips
            show-size
            class="w-100"
          ></v-file-input>

          <v-btn
            class="mt-3 bg-primary rounded-lg"
            :disabled="!selectedFiles.length"
            @click="uploadPhotos"
          >
            SAVE
          </v-btn>
        </div>
      </v-card>
    </v-col>

    <v-dialog v-model="previewDialog" max-width="600">
      <v-card>
        <v-img :src="previewImage" height="400" contain class="mt-3"></v-img>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text color="primary" @click="previewDialog = false"
            >Close</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import photoService from "../service/PhotoService";
import axios from "@/config";
export default {
  props: { taskId: Number },
  data: () => ({
    previewDialog: false,
    previewImage: null,
    photoList: [],
    selectedFiles: [],
    previewPhotos: [],
    taskPhotoDto: {},
  }),
  computed: {
    loginUser() {
      const user = JSON.parse(localStorage.getItem("loginUser"));
      return user || {};
    },
  },
  mounted() {
    this.getPhotoList();
  },
  methods: {
    showImage(fileName) {
      if (!fileName) return "";
      console.log(`${axios.defaults.baseURL}/photo/${fileName}.png`);

      return `${axios.defaults.baseURL}/photo/${fileName}.png`;
    },
    openPreview(imageUrl) {
      this.previewImage = this.showImage(imageUrl);
      this.previewDialog = true;
    },
    getPhotoList() {
      photoService
        .getPhotoList(this.taskId)
        .then((response) => {
          this.photoList = response || [];
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    previewSelected() {
      this.previewPhotos = [];
      for (let file of this.selectedFiles) {
        const reader = new FileReader();
        reader.onload = (e) => this.previewPhotos.push(e.target.result);
        reader.readAsDataURL(file);
      }
    },
    uploadPhotos() {
      if (!this.selectedFiles.length) return;
      const formData = new FormData();

      this.selectedFiles.forEach((f) => formData.append("files", f));

      photoService
        .addTaskPhoto(formData, this.taskId)
        .then((response) => {
          // console.log(response);

          // this.$swal("Success!", "Photos uploaded successfully!", "success");
          this.selectedFiles = [];
          this.previewPhotos = [];
          this.getPhotoList();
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
  watch: {
    selectedFiles() {
      this.previewSelected();
    },
  },
  computed: {},
};
</script>

<style scoped>
.message {
  position: absolute !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  background: #fff !important;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04) !important;
}

.fixed-toolbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
}

.px-5.pt-3 {
  padding-top: 70px !important;
}
</style>
