<template>
  <v-row no-gutters>
    <v-col cols="12" md="8" sm="12" class="mt-1">
      <v-table fixed-header height="91vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>
              <th class="text-center white--text bg-primary">Company Name</th>
              <th class="text-center white--text bg-primary">Branch Name</th>
              <th class="text-center white--text bg-primary">Phone</th>
              <th class="text-center white--text bg-primary">Address</th>
              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in branchList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.branchId == selectedOne.branchId
                    ? '#def3ff'
                    : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">{{ item.companyDto?.companyName }}</td>
              <td class="text-center">{{ item?.branchName }}</td>
              <td class="text-center">{{ item?.phone }}</td>
              <td class="text-start">{{ item?.address }}</td>
              <td class="text-center">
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
    <v-col cols="12" md="4" sm="12" class="d-flex align-center justify-center">
      <v-row class="align-center" no-gutters>
        <v-col class="pa-2">
          <v-card variant="outlined" class="pl-2 pr-2">
            <v-form class="pt-2">
              <v-row no-gutters>
                <v-col cols="12" md="12" class="pt-2">
                  <v-autocomplete
                    v-model="branchDto.companyDto"
                    item-text="companyName"
                    item-title="companyName"
                    :items="companyList"
                    label="Company Name"
                    name="companyName"
                    return-object
                    density="compact"
                    variant="outlined"
                    filled
                  >
                  </v-autocomplete>
                </v-col>
                <v-col cols="12" md="12">
                  <v-text-field
                    v-model="branchDto.branchName"
                    label="Branch Name"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Branch Name is required']"
                  />
                </v-col>

                <v-col cols="12" md="12">
                  <v-text-field
                    v-model="branchDto.phone"
                    label="Phone"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Phone is required']"
                  />
                </v-col>

                <v-col cols="12" md="12">
                  <v-textarea
                    v-model="branchDto.address"
                    label="Address"
                    density="compact"
                    variant="outlined"
                    rows="4"
                    :rules="[(v) => !!v || 'Address is required']"
                    data-gramm="false"
                  ></v-textarea>
                </v-col>

                <v-col cols="12" md="12" class="text-right pb-2">
                  <v-btn
                    class="bg-primary mt-2"
                    :disabled="!isFormValid"
                    @click="saveBranch"
                  >
                    {{ saveOrUpdate }}</v-btn
                  >
                </v-col>
              </v-row>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
    <v-col>
      <v-dialog v-model="dialogDelete" width="500">
        <v-card>
          <v-card-title class="text-h5 white--text bg-red">
            Delete
          </v-card-title>

          <v-card-text class="text-h6">
            Are you sure to delete({{ selectedOne?.branchName }})?
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="black" text @click="dialogDelete = false">
              CANCEL
            </v-btn>
            <v-btn dark class="bg-red" text @click="clickDeleteDialog">
              DELETE
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>
<script>
import companyService from "../service/CompanyService";
import branchService from "../service/BranchService";
export default {
  data: () => ({
    saveOrUpdate: "SAVE",
    selectedOne: {},
    branchDto: {},
    branchList: [],
    companyList: [],
    dialogDelete: false,
  }),
  props: {},
  mounted: function () {
    this.getCompanyList();
    this.getBranchList();
  },
  methods: {
    getCompanyList() {
      companyService
        .getCompanyList()
        .then((response) => {
          this.companyList.splice(0);
          this.companyList.push(...response);
          this.branchDto.companyDto = this.companyList[0];
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getBranchList() {
      branchService
        .getBranchList()
        .then((response) => {
          this.branchList.splice(0);
          this.branchList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getBranchList() {
      branchService
        .getBranchList()
        .then((response) => {
          this.branchList.splice(0);
          this.branchList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    saveBranch() {
      if (
        !this.branchDto.branchName &&
        !this.branchDto.phone &&
        !this.branchDto.address
      ) {
        return;
      }

      if (this.saveOrUpdate === "SAVE") {
        branchService
          .addBranch(this.branchDto)
          .then((response) => {
            this.getBranchList();
            this.branchDto = {};
            this.branchDto.companyDto = this.companyList[0];
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      } else {
        branchService
          .updateBranch(this.branchDto)
          .then((response) => {
            this.getBranchList();
            this.branchDto = {};
            this.saveOrUpdate = "SAVE";
            this.branchDto.companyDto = this.companyList[0];
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },
    clickEdit(item) {
      this.selectedOne = item;
      this.branchDto = { ...item };
      this.saveOrUpdate = "UPDATE";
    },
    clickDelete(item) {
      this.selectedOne = item;
      this.dialogDelete = true;
    },
    clickDeleteDialog() {
      branchService
        .deleteBranch(this.selectedOne.branchId)
        .then(() => {
          this.dialogDelete = false;
          this.getBranchList();
          this.selectedOne = {};
        })
        .catch((error) => {
          this.dialogDelete = false;
          this.$swal(
            "Fail!",
            error.response?.data?.message || "Delete Error!",
            "error"
          );
        });
    },
  },
  watch: {},
  components: {},
  computed: {
    isFormValid() {
      return (
        !!this.branchDto.companyDto &&
        !!this.branchDto.branchName &&
        !!this.branchDto.phone &&
        !!this.branchDto.address
      );
    },
  },
};
</script>
<style scoped></style>
