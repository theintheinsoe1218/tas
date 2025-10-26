<template>
  <v-row no-gutters class="pl-1 pr-1 pt-1">
    <v-col cols="4" md="2" class="pt-4">
      <v-autocomplete
        v-model="branchDto"
        label="Branch"
        :items="branchList"
        item-text="branchName"
        item-title="branchName"
        density="compact"
        variant="outlined"
        return-object
        filled
        @update:modelValue="getUserListMethod"
      ></v-autocomplete>
    </v-col>
    <v-col cols="4" md="2" class="pt-4 pl-2">
      <v-autocomplete
        v-model="userType"
        :items="userTypeList"
        label="User Type"
        density="compact"
        variant="outlined"
        filled
        @update:modelValue="getUserListMethod"
      ></v-autocomplete>
    </v-col>
    <v-col cols="4" md="2" class="pl-3 pt-4">
      <v-btn
        icon="mdi-plus-circle"
        size="small"
        class="bg-primary"
        @click="clickUserDialog()"
      ></v-btn>

      <v-btn
        icon="mdi-layers-search-outline"
        class="ml-3"
        size="small"
        color="black"
        @click="dialogSearch = true"
      ></v-btn>
    </v-col>
    <v-col cols="12" md="12">
      <v-table fixed-header height="79vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>
              <th class="text-center white--text bg-primary">Branch</th>
              <th class="text-center white--text bg-primary">Profile</th>
              <th class="text-center white--text bg-primary">User</th>
              <th class="text-center white--text bg-primary">Phone</th>
              <th class="text-center white--text bg-primary">Address</th>
              <th class="text-center white--text bg-primary">UserType</th>
              <th class="text-center white--text bg-primary">Status</th>
              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in userList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.userAccountId == selectedOne.userAccountId
                    ? '#def3ff'
                    : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">{{ item.branchDto.branchName }}</td>
              <td class="text-start">{{ item.profileName }}</td>
              <td class="text-start">{{ item.userName }}</td>

              <td class="text-center">{{ item.phone }}</td>
              <td class="text-start">{{ item.address }}</td>
              <td class="text-center">{{ item.userType }}</td>
              <td class="text-center">
                <v-chip
                  density="compact"
                  v-if="item.status == 1"
                  class="bg-green"
                  >Active</v-chip
                >
                <v-chip density="compact" v-else class="bg-red"
                  >Inactive</v-chip
                >
              </td>
              <td class="text-center">
                <v-btn
                  class="ml-2"
                  small
                  icon
                  color="green"
                  @click="clickPhoto(item)"
                  density="compact"
                >
                  <v-icon size="small">mdi-image</v-icon></v-btn
                >
                <v-btn
                  class="ml-1"
                  small
                  icon
                  color="green"
                  @click="clickEdit(item)"
                  density="compact"
                >
                  <v-icon size="small">mdi-pencil</v-icon></v-btn
                >
                <v-btn
                  class="ml-1"
                  small
                  icon
                  color="red"
                  @click="clickDelete(item)"
                  density="compact"
                >
                  <v-icon size="small">mdi-delete</v-icon></v-btn
                >
              </td>
            </tr>
            <v-divider />
          </tbody>
        </template>
      </v-table>
    </v-col>
    <v-col>
      <v-bottom-sheet fullscreen scrollable v-model="userDialog">
        <v-sheet class="information-window-v-sheet">
          <userAccountForm
            @closeDialog="CloseDialog()"
            :user="user"
            :saveOrUpdate="saveOrupdate"
            @saveUserAccount="saveUa()"
          ></userAccountForm>
        </v-sheet>
      </v-bottom-sheet>
    </v-col>
    <v-col>
      <v-dialog v-model="dialogDelete" width="500">
        <v-card>
          <v-card-title class="text-h5 white--text bg-red">
            Delete
          </v-card-title>

          <v-card-text class="text-h6">
            Are you sure to delete({{ selectedOne.profileName }})?
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="black" text @click="dialogDelete = false">
              CANCEL
            </v-btn>
            <v-btn dark class="bg-red" text @click="clickDeleteDialog()">
              DELETE
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
    <v-col>
      <v-dialog v-model="dialogSearch" width="500" persistent>
        <v-card>
          <v-card-title class="text-h5 white--text primary">
            To find the data.
          </v-card-title>
          <v-card-text>
            <v-row no-gutters>
              <v-col cols="12" md="12" class="pt-2">
                <v-text-field
                  v-model="searchText"
                  density="compact"
                  variant="outlined"
                  label="Search"
                  autofocus
                  filled
                  @keyup.enter="clickSearch"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" text @click="dialogSearch = false">
              CANCEL
            </v-btn>
            <v-btn class="bg-primary" @click="clickSearch"> Search </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
    <v-col cols="12" md="12">
      <v-bottom-sheet v-model="photoDialog" fullscreen scrollable>
        <v-sheet class="information-window-v-sheet">
          <uaPhotoDialog
            @closePhotoDialog="closePhotoDialog"
            :user="uaPhoto"
            @userListMethod="getUserListMethod()"
          ></uaPhotoDialog>
        </v-sheet>
      </v-bottom-sheet>
    </v-col>
  </v-row>
</template>
<script>
import userService from "../service/UserAccountService.js";
import branchService from "../service/BranchService.js";
import userAccountForm from "../components/UserAccountForm.vue";
import uaPhotoDialog from "@/components/UaPhotoDialog.vue";
export default {
  data: () => ({
    userList: [],
    branchList: [],
    userTypeList: ["ADMIN", "MANAGER", "LEADER", "STAFF"],
    userType: "ADMIN",
    selectedOne: {},
    branchDto: {},
    userDialog: false,
    user: {},
    saveOrupdate: "SAVE",
    dialogDelete: false,
    dialogSearch: false,
    searchText: "",
    photoDialog: false,
    uaPhoto: {},
  }),
  props: {},
  mounted: function () {
    this.getBranchList();
  },
  methods: {
    getBranchList: function () {
      branchService
        .getBranchList()
        .then((response) => {
          this.branchList.splice(0, this.branchList.length);
          this.branchList.push(...response);
          this.branchDto = this.branchList[0];
          this.getUserListMethod();
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getUserListMethod: function () {
      userService
        .getUserList(this.userType, this.branchDto.branchId)
        .then((response) => {
          this.userList.splice(0, this.userList.length);
          this.userList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickUserDialog() {
      this.userDialog = true;
      this.user = {};
    },
    CloseDialog() {
      this.userDialog = false;
      this.user = {};
      this.saveOrupdate = "SAVE";
    },
    saveUa() {
      this.userDialog = false;
      this.getUserListMethod();
    },
    clickEdit(item) {
      this.userDialog = true;
      this.saveOrupdate = "UPDATE";
      this.user = { ...item };
    },
    clickDelete(item) {
      this.dialogDelete = true;
      this.selectedOne = { ...item };
    },
    clickDeleteDialog() {
      this.dialogDelete = false;
      userService
        .deleteUserList(this.selectedOne)
        .then((response) => {
          this.getUserListMethod();
          this.$swal({
            title: "Successful",
            text: "Delete,Success!",
            type: "success",
            timer: 500,
          });
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickSearch() {
      this.dialogSearch = false;
      userService
        .getUserList("ALL", 0, this.searchText)
        .then((response) => {
          this.userList.splice(0, this.userList.length);
          this.userList.push(...response);
          this.searchText = "";
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickPhoto: function (item) {
      this.photoDialog = true;
      this.uaPhoto = { ...item };
    },
    closePhotoDialog() {
      this.photoDialog = false;
      this.getUserListMethod();
    },
  },
  watch: {},
  components: { userAccountForm, uaPhotoDialog },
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
</style>
