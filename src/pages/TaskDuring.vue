<template>
  <v-row no-gutters>
    <v-col cols="12" md="8" sm="12" class="mt-1">
      <v-table fixed-header height="91vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>

              <th class="text-center white--text bg-primary">Task Type Name</th>
              <th class="text-center white--text bg-primary">Type</th>
              <th class="text-center white--text bg-primary">Description</th>
              <th class="text-center white--text bg-primary">Task During</th>

              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in taskDuringList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.taskDuringId == selectedOne.taskDuringId
                    ? '#def3ff'
                    : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">
                {{ item.taskTypeDto?.name }}
              </td>
              <td class="text-center">{{ item?.type }}</td>
              <td class="text-center">{{ item?.description }}</td>
              <td class="text-center">{{ item?.taskDuring }}</td>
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
                    v-model="taskDuringDto.taskTypeDto"
                    item-text="name"
                    item-title="name"
                    :items="taskTypeList"
                    label="Task Type Name"
                    name="name"
                    return-object
                    density="compact"
                    variant="outlined"
                    filled
                  >
                  </v-autocomplete>
                </v-col>
                <v-col cols="12" md="12">
                  <v-text-field
                    v-model="taskDuringDto.type"
                    label="Type"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Type is required']"
                  />
                </v-col>
                <v-col cols="12" md="12">
                  <v-textarea
                    v-model="taskDuringDto.description"
                    label="Description"
                    density="compact"
                    variant="outlined"
                    rows="3"
                    :rules="[(v) => !!v || 'Description is required']"
                    data-gramm="false"
                  ></v-textarea>
                </v-col>
                <v-col cols="12" md="12">
                  <v-text-field
                    v-model.number="taskDuringDto.taskDuring"
                    label="Task During"
                    type="number"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Task During is required']"
                  />
                </v-col>

                <v-col cols="12" md="12" class="text-right pb-2">
                  <v-btn
                    class="bg-primary mt-2"
                    :disabled="!isFormValid"
                    @click="saveTaskDuring"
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
            Are you sure to delete({{ selectedOne?.type }})?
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
import taskTypeService from "../service/TaskTypeService";
import taskduringService from "../service/TaskDuringService";
export default {
  data: () => ({
    saveOrUpdate: "SAVE",
    selectedOne: {},
    taskDuringDto: {},
    taskDuringList: [],
    taskTypeList: [],
    dialogDelete: false,
  }),
  props: {},
  mounted: function () {
    this.getTaskTypeList();
    this.getTaskDuringList();
  },
  methods: {
    getTaskTypeList() {
      taskTypeService
        .getTaskTypeList()
        .then((response) => {
          this.taskTypeList.splice(0);
          this.taskTypeList.push(...response);
          this.taskDuringDto.taskTypeDto = this.taskTypeList[0];
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getTaskDuringList() {
      taskduringService
        .getTaskDuringList()
        .then((response) => {
          this.taskDuringList.splice(0);
          this.taskDuringList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },

    saveTaskDuring() {
      if (!this.taskDuringDto.type || !this.taskDuringDto.taskDuring) {
        return;
      }
      if (this.saveOrUpdate === "SAVE") {
        taskduringService
          .addTaskDuring(this.taskDuringDto)
          .then((response) => {
            this.getTaskDuringList();
            this.taskDuringDto = {};
            this.taskDuringDto.taskTypeDto = this.taskTypeList[0];
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      } else {
        taskduringService
          .updateTaskDuring(this.taskDuringDto)
          .then((response) => {
            this.getTaskDuringList();
            this.taskDuringDto = {};
            this.taskDuringDto.taskTypeDto = this.taskTypeList[0];
            this.saveOrUpdate = "SAVE";
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },
    clickEdit(item) {
      this.selectedOne = item;
      this.taskDuringDto = { ...item };
      this.saveOrUpdate = "UPDATE";
    },
    clickDelete(item) {
      this.selectedOne = item;
      this.dialogDelete = true;
    },
    clickDeleteDialog() {
      taskduringService
        .deleteTaskDuring(this.selectedOne.taskDuringId)
        .then(() => {
          this.dialogDelete = false;
          this.getTaskDuringList();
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
        !!this.taskDuringDto.type &&
        !!this.taskDuringDto.description &&
        !!this.taskDuringDto.taskDuring
      );
    },
  },
};
</script>
<style scoped></style>
