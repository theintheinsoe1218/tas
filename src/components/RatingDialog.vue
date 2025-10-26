<template>
  <v-row no-gutters>
    <v-col cols="12">
      <v-toolbar dark color="primary " class="pl-2 pr-2" density="compact">
        <v-toolbar-title>Rating</v-toolbar-title>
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
      <div style="padding-bottom: 80px">
        <v-card
          v-for="(rating, index) in ratingList"
          :key="index"
          class="mb-2"
          variant="outlined"
        >
          <v-card-title class="d-flex justify-center align-center">
            <img
              :src="rating?.photo || '/info/userimage.png'"
              alt="User Photo"
              width="50"
              height="50"
              style="border-radius: 50%; object-fit: cover"
            />
            <span class="font-weight-bold ml-2">
              {{ rating.userAccountDto?.userName }}
            </span>
            <v-spacer></v-spacer>
            <span class="grey--text text--darken-1" style="font-size: 12px">
              {{ rating?.date }}
            </span>
          </v-card-title>

          <v-card-text class="pl-7 ml-10 mt-1">
            <v-rating
              :model-value="parseInt(rating?.rating)"
              color="blue-darken-3"
              empty-icon=""
              background-color="transparent"
              readonly
              size="28"
            ></v-rating>
          </v-card-text>
        </v-card>
      </div>
    </v-col>

    <v-col class="message">
      <v-card class="d-flex align-center" flat elevation="10">
        <v-card-text class="mt-3">
          <div class="d-flex flex-column align-center">
            <span class="mb-1 font-weight-bold">Rating....</span>
            <v-rating
              v-model="ratingDto.rating"
              color="blue-darken-3"
              background-color="grey-lighten-2"
              size="50"
              :length="5"
            ></v-rating>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-btn
            class="bg-primary rounded-lg mx-3 mb-3"
            :disabled="!ratingDto.rating"
            @click="saveRating"
          >
            SAVE
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
import ratingService from "../service/RatingService";

export default {
  data: () => ({
    ratingList: [],
    ratingDto: {
      rating: 0,
    },
  }),
  props: { taskId: Number },
  mounted() {
    this.getRatingList();
  },
  methods: {
    getRatingList() {
      ratingService
        .getRatingList(this.taskId)
        .then((response) => {
          this.ratingList.splice(0);
          this.ratingList = [...response];
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    saveRating() {
      this.ratingDto = {
        ...this.ratingDto,
        userAccountDto: { userAccountId: this.loginUser?.userId },
        taskId: this.taskId,
      };

      ratingService
        .addRating(this.ratingDto)
        .then(() => {
          this.getRatingList();
          this.ratingDto = { rating: 0 };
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
  computed: {
    loginUser() {
      const user = JSON.parse(localStorage.getItem("loginUser"));
      return user || {};
    },
  },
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
</style>
