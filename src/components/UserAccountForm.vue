<template>
  <v-row no-gutters>
    <v-col cols="12">
      <v-toolbar dark color="primary pl-2 pr-2" density="compact">
        <v-toolbar-title>UserAccount Form ({{ saveOrUpdate }})</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon dark @click="$emit('closeDialog')">
          <v-icon>mdi-close-circle</v-icon>
        </v-btn>
      </v-toolbar>
    </v-col>
    <v-col cols="12" md="12" class="bg-white pa-4 ma-1">
      <v-row no-gutters>
        <v-col cols="6" md="2" class="pl-2">
          <v-autocomplete
            v-model="user.branchDto"
            :items="branchList"
            item-text="branchName"
            item-title="branchName"
            label="Branch"
            name="branch"
            return-object
            required
            density="compact"
            variant="outlined"
            filled
          ></v-autocomplete>
        </v-col>
        <v-col cols="6" md="2" class="pl-2">
          <v-autocomplete
            v-model="user.userType"
            :items="userTypeList"
            return-object
            density="compact"
            variant="outlined"
            required
            autocomplete="off"
            label="User Type"
            auto-select-first
          ></v-autocomplete>
        </v-col>
        <v-col cols="6" md="2" class="pl-2">
          <v-text-field
            v-model="user.profileName"
            label="Profile Name"
            density="compact"
            variant="outlined"
          ></v-text-field>
        </v-col>

        <v-col cols="6" md="2" class="pl-2" v-if="supplierType == 'ua'">
          <v-text-field
            v-model="user.userName"
            label="User Name"
            density="compact"
            variant="outlined"
          ></v-text-field>
        </v-col>
        <v-col cols="6" md="2" class="pl-2">
          <v-text-field
            v-model="user.userName"
            label="User Name"
            density="compact"
            variant="outlined"
          ></v-text-field>
        </v-col>
        <v-col cols="6" md="2" class="pl-2">
          <v-text-field
            v-model="user.password"
            label="Password"
            density="compact"
            variant="outlined"
          ></v-text-field>
        </v-col>

        <v-col cols="6" md="2" class="pl-2">
          <v-text-field
            v-model="user.phone"
            label="Phone"
            density="compact"
            variant="outlined"
          ></v-text-field>
        </v-col>

        <v-col cols="6" md="4" class="pl-2">
          <v-textarea
            v-model="user.address"
            label="Address"
            density="compact"
            variant="outlined"
            rows="1"
          ></v-textarea>
        </v-col>

        <v-col cols="12" md="12" class="text-right pb-2 pl-2">
          <v-btn
            class="bg-primary mt-2"
            :disabled="!isFormValid"
            @click="saveUserAccount()"
            >{{ saveOrUpdate }}</v-btn
          >
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>
<script>
import branchService from "../service/BranchService";
import userService from "../service/UserAccountService";
export default {
  data: () => ({
    branchList: [],
    uaList: ["ADMIN", "MANAGER", "LEADER", "STAFF"],
    userTypeList: [],
  }),
  props: {
    user: { type: Object, required: true },
    saveOrUpdate: { type: String, required: true },
    supplierType: { type: String, required: true },
  },
  mounted: function () {
    this.branchListMethod();
    this.userTypeList.splice(0);
    this.userTypeList.push(...this.uaList);
    // this.user.userType = this.userTypeList[0];
    // console.log(this.user);
  },
  methods: {
    branchListMethod: function () {
      branchService
        .getBranchList()
        .then((response) => {
          this.branchList.splice(0, this.branchList.length);
          this.branchList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    saveUserAccount() {
      if (this.saveOrUpdate == "SAVE") {
        userService
          .addUserList(this.user)
          .then((response) => {
            this.$emit("saveUserAccount");
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      } else {
        userService
          .updateUserList(this.user)
          .then((response) => {
            this.$emit("saveUserAccount");
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },
  },
  computed: {
    isFormValid() {
      return (
        this.user.branchDto &&
        this.user.userType &&
        this.user.profileName &&
        this.user.userName &&
        this.user.password
      );
    },
  },
  watch: {},
  components: {},
};
</script>
<style scoped></style>
